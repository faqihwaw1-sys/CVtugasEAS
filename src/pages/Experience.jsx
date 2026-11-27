import { Avatar, Box, Card, CardContent, Chip, Container, Typography } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import { profile } from '../data/profile.js';

// Satu item timeline: ikon di kiri, Card di kanan, garis vertikal sebagai penghubung
function TimelineItem({ icon, item }) {
  return (
    <Box
      sx={{
        position: 'relative',
        pl: { xs: 6, sm: 8 },
        pb: 3,
        '&:last-child': { pb: 0 },
        '&::before': {
          content: '""',
          position: 'absolute',
          left: { xs: 17, sm: 23 },
          top: 0,
          bottom: 0,
          width: 2,
          bgcolor: 'divider',
        },
        '&:last-child::before': { display: 'none' },
      }}
    >
      <Avatar
        sx={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: { xs: 36, sm: 48 },
          height: { xs: 36, sm: 48 },
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
        }}
      >
        {icon}
      </Avatar>

      <Card variant="outlined">
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 1,
            }}
          >
            <Box>
              <Typography variant="h6" component="h3">
                {item.title}
              </Typography>
              <Typography color="primary" sx={{ fontWeight: 600 }}>
                {item.place}
              </Typography>
            </Box>
            <Chip label={item.period} size="small" />
          </Box>

          <Box component="ul" sx={{ mt: 1.5, mb: 0, pl: 2.5, color: 'text.secondary' }}>
            {item.points.map((point) => (
              <Typography key={point} component="li" sx={{ mb: 0.5, lineHeight: 1.7 }}>
                {point}
              </Typography>
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default function Experience() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 } }}>
      <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, mb: 5 }}>
        Pengalaman & Pendidikan
      </Typography>

      <Typography variant="h5" component="h2" sx={{ mb: 3 }}>
        Pendidikan
      </Typography>
      <Box sx={{ mb: 6 }}>
        {profile.education.map((item) => (
          <TimelineItem key={item.title} icon={<SchoolIcon />} item={item} />
        ))}
      </Box>

      <Typography variant="h5" component="h2" sx={{ mb: 3 }}>
        Pengalaman Kerja
      </Typography>
      <Box>
        {profile.experience.map((item) => (
          <TimelineItem key={item.title} icon={<WorkIcon />} item={item} />
        ))}
      </Box>
    </Container>
  );
}
