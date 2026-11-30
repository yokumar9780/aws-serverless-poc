#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
FRONTEND_DIR="$(cd -- "$SCRIPT_DIR/.." && pwd)"
REGION="${AWS_REGION:-${AWS_DEFAULT_REGION:-eu-west-1}}"
FUNCTION_NAME="${FRONTEND_FUNCTION_NAME:-order-management-frontend}"
ENDPOINT_NAME="${FRONTEND_ENDPOINT_NAME:-dev}"
APPLICATION_STACK="${APPLICATION_STACK:-ApplicationStack}"
SHARED_STACK="${SHARED_STACK:-SharedStack}"

for command in aws node npm; do
  if ! command -v "$command" >/dev/null 2>&1; then
    printf 'Error: %s is required.\n' "$command" >&2
    exit 1
  fi
done

export AWS_PAGER=""
if ! aws lambda-web help >/dev/null 2>&1; then
  printf 'Error: AWS CLI with lambda-web support is required; run aws lambda-web help and update AWS CLI if necessary.\n' >&2
  exit 1
fi

aws sts get-caller-identity --region "$REGION" --no-cli-pager >/dev/null

get_stack_output() {
  local stack="$1" key="$2" value
  value="$(aws cloudformation describe-stacks \
    --stack-name "$stack" --region "$REGION" --no-cli-pager \
    --query "Stacks[0].Outputs[?OutputKey=='${key}'].OutputValue | [0]" --output text)"
  if [[ -z "$value" || "$value" == "None" || "$value" == "null" ]]; then
    printf 'Error: output %s not found in stack %s in %s.\n' "$key" "$stack" "$REGION" >&2
    return 1
  fi
  printf '%s' "$value"
}

export NEXT_PUBLIC_API_URL
export NEXT_PUBLIC_COGNITO_CLIENT_ID
NEXT_PUBLIC_API_URL="$(get_stack_output "$APPLICATION_STACK" ApiUrl)"
NEXT_PUBLIC_COGNITO_CLIENT_ID="$(get_stack_output "$SHARED_STACK" UserPoolClientId)"
export NEXT_PUBLIC_REGION="$REGION"

printf 'Building frontend for %s using API stack %s and Cognito stack %s.\n' \
  "$REGION" "$APPLICATION_STACK" "$SHARED_STACK"
cd -- "$FRONTEND_DIR"
npm ci
npm run build
npm run package

printf 'Deploying %s (endpoint %s) to %s.\n' "$FUNCTION_NAME" "$ENDPOINT_NAME" "$REGION"
aws lambda-web deploy \
  --name "$FUNCTION_NAME" \
  --code .next/standalone \
  --endpoint-name "$ENDPOINT_NAME" \
  --region "$REGION" \
  --create \
  --no-cli-pager
