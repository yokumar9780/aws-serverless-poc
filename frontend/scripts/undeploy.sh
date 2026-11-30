#!/usr/bin/env bash
set -euo pipefail

REGION="${AWS_REGION:-${AWS_DEFAULT_REGION:-eu-west-1}}"
FUNCTION_NAME="${FRONTEND_FUNCTION_NAME:-order-management-frontend}"

if (( $# != 0 )); then
  printf 'Usage: bash frontend/scripts/undeploy.sh\n' >&2
  exit 1
fi

if ! command -v aws >/dev/null 2>&1; then
  printf 'Error: AWS CLI is required.\n' >&2
  exit 1
fi

export AWS_PAGER=""
if ! aws lambda-web get-web-function --generate-cli-skeleton input >/dev/null 2>&1; then
  printf 'Error: AWS CLI with lambda-web support is required; run aws lambda-web help and update AWS CLI if necessary.\n' >&2
  exit 1
fi

account="$(aws sts get-caller-identity --region "$REGION" --query Account --output text --no-cli-pager)"
function_arn="$(aws lambda-web get-web-function --function-name "$FUNCTION_NAME" \
  --region "$REGION" --query functionArn --output text --no-cli-pager)"

if [[ ! "$account" =~ ^[0-9]{12}$ || -z "$function_arn" || "$function_arn" == "None" || "$function_arn" == "null" ]]; then
  printf 'Error: unable to determine the AWS account or Web Function ARN; nothing was deleted.\n' >&2
  exit 1
fi

printf 'AWS account: %s\nRegion: %s\nWeb Function: %s\nARN: %s\n' \
  "$account" "$REGION" "$FUNCTION_NAME" "$function_arn"
printf 'This deletes the Web Function and ALL its endpoints and revisions. The backend, deployment S3 bucket, IAM role, and CloudWatch logs remain.\n'
printf 'Type the Web Function name exactly to confirm: '
if ! IFS= read -r confirmation || [[ "$confirmation" != "$FUNCTION_NAME" ]]; then
  printf '\nCancelled; nothing was deleted.\n' >&2
  exit 1
fi

aws lambda-web delete-web-function --function-name "$function_arn" \
  --region "$REGION" --no-cli-pager
printf 'Deletion requested; waiting for the Web Function to be removed...\n'
aws lambda-web wait web-function-deleted --function-name "$function_arn" \
  --region "$REGION" --no-cli-pager
printf 'Web Function deleted: %s\n' "$function_arn"
