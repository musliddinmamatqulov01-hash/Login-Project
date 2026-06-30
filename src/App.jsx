import React, { useState } from 'react';
import { 
  Container, 
  TextField, 
  Checkbox, 
  FormControlLabel, 
  Button, 
  Typography, 
  Box, 
  FormHelperText 
} from '@mui/material';

export default function RegistrationForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agree, setAgree] = useState(false);
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmError, setConfirmError] = useState('');
  const [agreeError, setAgreeError] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    let isValid = true;

    if (!name.trim()) {
      setNameError('Name is required');
      isValid = false;
    } else {
      setNameError('');
    }

    if (!email.includes('@')) {
      setEmailError('Enter a valid email address');
      isValid = false;
    } else {
      setEmailError('');
    }

    if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      isValid = false;
    } else {
      setPasswordError('');
    }

    if (password !== confirm) {
      setConfirmError('Passwords do not match');
      isValid = false;
    } else {
      setConfirmError('');
    }

    if (!agree) {
      setAgreeError('You must accept the terms and conditions');
      isValid = false;
    } else {
      setAgreeError('');
    }

    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      setIsSubmitting(true);
      
      setTimeout(() => {
        alert('Registration successful!');
        setIsSubmitting(false);
      }, 2000);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPassword('');
    setConfirm('');
    setAgree(false);
    
    setNameError('');
    setEmailError('');
    setPasswordError('');
    setConfirmError('');
    setAgreeError('');
    
    setIsSubmitting(false);
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 4, p: 3, boxShadow: 3, borderRadius: 2, bgcolor: 'background.paper' }}>
        <Typography variant="h5" component="h1" gutterBottom align="center">
          Register 
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            margin="normal"
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={!!nameError}
            helperText={nameError}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!emailError}
            helperText={emailError}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!passwordError}
            helperText={passwordError}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Confirm Password"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            error={!!confirmError}
            helperText={confirmError}
          />

          <Box sx={{ mt: 1 }}>
            <FormControlLabel
              control={
                <Checkbox 
                  checked={agree} 
                  onChange={(e) => setAgree(e.target.checked)} 
                  color="primary"
                />
              }
              label="I agree to the terms and conditions"
            />
            {agreeError && <FormHelperText error>{agreeError}</FormHelperText>}
          </Box>

          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </Button>
            
            <Button
              type="button"
              variant="outlined"
              color="secondary"
              fullWidth
              onClick={handleReset}
              disabled={isSubmitting}
            >
              Reset
            </Button>
          </Box>
        </form>
      </Box>
    </Container>
  );
}