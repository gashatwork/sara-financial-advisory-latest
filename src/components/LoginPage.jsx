
// src/components/LoginPage.jsx 
'use client';
import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Link,
  Avatar,
  Alert,
  Container,
  Grid,
  IconButton,
  InputAdornment
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  ContactSupport
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

// Styled components
const BackgroundContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(2),
}));

const LoginCard = styled(Card)(({ theme }) => ({
  maxWidth: 400,
  width: '100%',
  borderRadius: theme.spacing(2),
  boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
  overflow: 'visible',
}));

const LogoContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: theme.spacing(3),
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  width: 60,
  height: 60,
  backgroundColor: '#1976d2',
  marginRight: theme.spacing(1),
}));

const ContactCard = styled(Card)(({ theme }) => ({
  maxWidth: 400,
  width: '100%',
  marginTop: theme.spacing(2),
  borderRadius: theme.spacing(2),
  backgroundColor: 'rgba(255,255,255,0.95)',
}));

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: 'farhana@epf.gov.my',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('Login attempt:', formData);
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Add your authentication logic here
      // router.push('/dashboard');
    } catch (err) {
      setError('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <BackgroundContainer>
      <Container maxWidth="xl">
        <Grid container spacing={4} alignItems="center" justifyContent="center">
          <Grid item xs={12} lg={6}>
            <Box display="flex" flexDirection="column" alignItems="center">
              <LoginCard>
                <CardContent sx={{ p: 4 }}>
                  <LogoContainer>
                    <StyledAvatar>
                      <Typography variant="h6" color="white">
                        KWSP
                      </Typography>
                    </StyledAvatar>
                    <Box>
                      <Typography variant="h6" fontWeight="bold" color="primary">
                        KWSP
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        EPF
                      </Typography>
                    </Box>
                  </LogoContainer>

                  <Typography variant="h5" align="center" gutterBottom>
                    Welcome to Smart Assistant
                  </Typography>
                  <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 3 }}>
                    Retirement Advisory (SARA)
                  </Typography>

                  {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                      {error}
                    </Alert>
                  )}

                  <Box component="form" onSubmit={handleSubmit}>
                    <TextField
                      fullWidth
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      margin="normal"
                      variant="outlined"
                      sx={{ mb: 2 }}
                      disabled={loading}
                    />

                    <TextField
                      fullWidth
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="••••••••"
                      margin="normal"
                      variant="outlined"
                      sx={{ mb: 3 }}
                      disabled={loading}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={togglePasswordVisibility}
                              edge="end"
                              disabled={loading}
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />

                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      size="large"
                      disabled={loading || !formData.password}
                      sx={{
                        py: 1.5,
                        borderRadius: 2,
                        textTransform: 'none',
                        fontSize: '1.1rem',
                        mb: 2
                      }}
                    >
                      {loading ? 'Logging in...' : 'Login'}
                    </Button>

                    <Box textAlign="center">
                      <Link 
                        href="#" 
                        variant="body2" 
                        color="text.secondary"
                        sx={{ textDecoration: 'none' }}
                      >
                        Forgot username or password? →
                      </Link>
                    </Box>
                  </Box>
                </CardContent>
              </LoginCard>

              <ContactCard>
                <CardContent sx={{ p: 3 }}>
                  <Box display="flex" alignItems="center">
                    <ContactSupport sx={{ color: 'warning.main', mr: 2 }} />
                    <Box>
                      <Typography variant="subtitle1" fontWeight="medium">
                        Cannot login?
                      </Typography>
                      <Link 
                        href="#" 
                        variant="body2" 
                        color="primary"
                        sx={{ textDecoration: 'none' }}
                      >
                        Contact us →
                      </Link>
                    </Box>
                  </Box>
                </CardContent>
              </ContactCard>
            </Box>
          </Grid>

          <Grid item lg={6} sx={{ display: { xs: 'none', lg: 'block' } }}>
            <Box 
              sx={{ 
                color: 'white', 
                textAlign: 'right',
                pr: 4
              }}
            >
              <Typography variant="h3" gutterBottom>
                Hello,
              </Typography>
              <Typography variant="h2" fontWeight="bold" gutterBottom>
                Welcome to
              </Typography>
              <Typography variant="h1" fontWeight="bold">
                SARA
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </BackgroundContainer>
  );
}


