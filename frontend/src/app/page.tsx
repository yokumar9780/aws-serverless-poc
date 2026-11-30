import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid2';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import StorageIcon from '@mui/icons-material/Storage';
import ApiIcon from '@mui/icons-material/Api';
import LockIcon from '@mui/icons-material/Lock';
import EmailIcon from '@mui/icons-material/Email';
import StreamIcon from '@mui/icons-material/Stream';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import ScheduleIcon from '@mui/icons-material/Schedule';
import InsightsIcon from '@mui/icons-material/Insights';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import type { PhaseInfo } from '@/types';

const phases: (PhaseInfo & { icon: React.ReactNode })[] = [
  {
    phase: 1,
    title: 'Project Setup & DynamoDB',
    description: 'CDK foundation, DynamoDB tables, shared code structure.',
    status: 'complete',
    features: ['CDK stacks', 'DynamoDB tables', 'GSIs', 'Shared code'],
    icon: <StorageIcon />,
  },
  {
    phase: 2,
    title: 'API Gateway + Lambda CRUD',
    description: 'REST API with Lambda handlers for orders and inventory.',
    status: 'current',
    features: ['REST API', 'Lambda handlers', 'Input validation', 'CORS'],
    icon: <ApiIcon />,
  },
  {
    phase: 3,
    title: 'Cognito Authentication',
    description: 'JWT-based auth with Cognito User Pool.',
    status: 'upcoming',
    features: ['User Pool', 'JWT authorizer', 'Sign-up/login', 'Token management'],
    icon: <LockIcon />,
  },
  {
    phase: 4,
    title: 'SQS Async Processing',
    description: 'Decouple notifications with SQS queues.',
    status: 'upcoming',
    features: ['SQS queues', 'DLQ', 'Idempotency', 'Reserved concurrency'],
    icon: <NotificationsIcon />,
  },
  {
    phase: 5,
    title: 'DynamoDB Streams + EventBridge',
    description: 'Event-driven architecture with change data capture.',
    status: 'upcoming',
    features: ['DynamoDB Streams', 'EventBridge', 'Custom event bus', 'Event routing'],
    icon: <StreamIcon />,
  },
  {
    phase: 6,
    title: 'SNS + SES Email',
    description: 'Email notifications via SNS fan-out and SES.',
    status: 'upcoming',
    features: ['SNS topics', 'SES emails', 'Email templates', 'Fan-out pattern'],
    icon: <EmailIcon />,
  },
  {
    phase: 7,
    title: 'Step Functions Workflow',
    description: 'Order orchestration with saga pattern.',
    status: 'upcoming',
    features: ['State machine', 'Saga pattern', 'Compensation', 'Workflow tracking'],
    icon: <AccountTreeIcon />,
  },
  {
    phase: 8,
    title: 'S3 Bulk Import',
    description: 'Bulk order creation via S3 file upload.',
    status: 'upcoming',
    features: ['S3 trigger', 'Presigned URLs', 'Batch processing', 'Error reporting'],
    icon: <UploadFileIcon />,
  },
  {
    phase: 9,
    title: 'Scheduled Cleanup',
    description: 'EventBridge cron to clean up stale orders.',
    status: 'upcoming',
    features: ['EventBridge scheduler', 'Stale detection', 'Auto-cancel', 'Inventory release'],
    icon: <ScheduleIcon />,
  },
  {
    phase: 10,
    title: 'Observability',
    description: 'X-Ray tracing, CloudWatch metrics and alarms.',
    status: 'upcoming',
    features: ['X-Ray', 'CloudWatch', 'Dashboards', 'Alarms'],
    icon: <InsightsIcon />,
  },
  {
    phase: 11,
    title: 'CI/CD Pipeline',
    description: 'GitHub Actions for automated deploy.',
    status: 'upcoming',
    features: ['GitHub Actions', 'PR checks', 'Auto-deploy', 'Build info'],
    icon: <RocketLaunchIcon />,
  },
];

function getStatusColor(status: PhaseInfo['status']) {
  switch (status) {
    case 'complete':
      return 'success';
    case 'current':
      return 'primary';
    case 'upcoming':
      return 'default';
  }
}

function getStatusIcon(status: PhaseInfo['status']) {
  switch (status) {
    case 'complete':
      return <CheckCircleIcon color="success" fontSize="small" />;
    case 'current':
      return <PlayCircleOutlineIcon color="primary" fontSize="small" />;
    case 'upcoming':
      return <RadioButtonUncheckedIcon color="disabled" fontSize="small" />;
  }
}

export default function HomePage() {
  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          AWS Serverless POC
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 720 }}>
          A step-by-step Order Management System built with AWS serverless services and CDK.
          Each phase introduces a new serverless concept, building on the previous one.
        </Typography>
      </Box>

      {/* Quick stats */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent>
              <Typography variant="overline" color="text.secondary">
                Current Phase
              </Typography>
              <Typography variant="h5">Phase 2</Typography>
              <Typography variant="body2" color="text.secondary">
                API Gateway + Lambda CRUD
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent>
              <Typography variant="overline" color="text.secondary">
                Region
              </Typography>
              <Typography variant="h5">eu-west-1</Typography>
              <Typography variant="body2" color="text.secondary">
                Ireland
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent>
              <Typography variant="overline" color="text.secondary">
                Stack
              </Typography>
              <Typography variant="h5">Next.js + CDK</Typography>
              <Typography variant="body2" color="text.secondary">
                Lambda Web Functions
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Phase roadmap */}
      <Typography variant="h5" gutterBottom>
        Phase Roadmap
      </Typography>
      <Grid container spacing={2}>
        {phases.map((phase) => (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={phase.phase}>
            <Card
              sx={{
                height: '100%',
                borderLeft: phase.status === 'current' ? 4 : 0,
                borderColor: 'primary.main',
                opacity: phase.status === 'upcoming' ? 0.75 : 1,
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {phase.icon}
                    <Typography variant="subtitle1" fontWeight={600}>
                      Phase {phase.phase}
                    </Typography>
                  </Box>
                  <Chip
                    label={phase.status}
                    size="small"
                    color={getStatusColor(phase.status)}
                    variant={phase.status === 'upcoming' ? 'outlined' : 'filled'}
                  />
                </Box>

                <Typography variant="body2" fontWeight={500} gutterBottom>
                  {phase.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                  {phase.description}
                </Typography>

                <List dense disablePadding>
                  {phase.features.map((feature) => (
                    <ListItem key={feature} disablePadding sx={{ py: 0.25 }}>
                      <ListItemIcon sx={{ minWidth: 28 }}>
                        {getStatusIcon(phase.status)}
                      </ListItemIcon>
                      <ListItemText
                        primary={feature}
                        primaryTypographyProps={{ variant: 'body2' }}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
