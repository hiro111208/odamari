import Alert from '@mui/material/Alert';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { useRandomJoke } from '../hooks/useRandomJoke';

export const Home = () => {
  const { joke, error, isLoading, fetchJoke } = useRandomJoke();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      <AppBar position="static" enableColorOnDark>
        <Toolbar>
          <Typography variant="h6" component="h1">
            ODAMARI
          </Typography>
        </Toolbar>
      </AppBar>

      <Container component="main" maxWidth="sm" sx={{ flex: 1, py: 4 }}>
        <Typography variant="h4" component="h2" gutterBottom>
          Random joke
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Press the button below for another joke.
        </Typography>

        {error ? (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        ) : null}

        <Card>
          <CardContent
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              justifyContent: 'center',
              minHeight: 160,
              gap: 2,
            }}
          >
            <Typography variant="body1" component="p">
              {joke}
            </Typography>
          </CardContent>
          <CardActions sx={{ px: 2, pb: 2 }}>
            <Button variant="contained" onClick={() => void fetchJoke()} disabled={isLoading}>
              Another joke
            </Button>
          </CardActions>
        </Card>
      </Container>
    </Box>
  );
};
