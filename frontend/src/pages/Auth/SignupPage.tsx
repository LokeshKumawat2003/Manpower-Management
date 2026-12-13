import {
  Button,
  FormControl,
  Heading,
  Input,
  Stack,
  Text,
  useToast,
} from '@chakra-ui/react';
import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { getDashboardPath } from '../../app/authorization';
import type { User } from '../../types';
import api, { ApiError, markTabSession } from '../../services/api';
import AuthStoryPanel, { AuthMobileFeatures } from './components/AuthStoryPanel';

type SignupResponse = {
  user: User;
};

const inputStyles = {
  h: '44px',
  bg: 'white',
  color: '#0F172A',
  fontSize: '14px',
  borderWidth: '1.5px',
  borderColor: '#E5E7EB',
  borderRadius: '10px',
  _placeholder: { color: '#94A3B8', fontSize: '14px' },
  _hover: { borderColor: '#C7CAF3' },
  _focusVisible: {
    borderColor: '#6366F1',
    boxShadow: '0 0 0 3px rgba(99, 102, 241, 0.14)',
  },
};

function SignupPage() {
  const toast = useToast();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Admin Signup | Manpower Management System';
    return () => {
      document.title = 'Manpower Management System';
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const mobileDigits = phone.replace(/\D/g, '').length;
    if (mobileDigits < 7 || mobileDigits > 15) {
      toast({
        title: 'Enter a valid mobile number with 7 to 15 digits.',
        status: 'error',
        duration: 4000,
        isClosable: true,
        position: 'top',
      });
      return;
    }
    if (password !== confirmPassword) {
      toast({
        title: 'Passwords do not match.',
        status: 'error',
        duration: 4000,
        isClosable: true,
        position: 'top',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const { data } = await api.post<SignupResponse>('/auth/signup', {
        name,
        email,
        phone,
        password,
      });
      markTabSession();
      toast({
        title: 'Admin account created successfully.',
        status: 'success',
        duration: 3000,
        isClosable: true,
        position: 'top',
      });
      navigate(getDashboardPath(data.user.role), {
        replace: true,
        state: { user: data.user },
      });
    } catch (error) {
      toast({
        title: error instanceof ApiError ? error.message : 'Unable to create the admin account right now.',
        status: 'error',
        duration: 4000,
        isClosable: true,
        position: 'top',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout storyPanel={<AuthStoryPanel />} mobileFooter={<AuthMobileFeatures />}>
      <Stack align="stretch" spacing="16px" textAlign="center" color="slate.900">
        <Stack spacing="6px" align="center">
          <Heading as="h1" fontSize="25px" fontWeight="800" color="#0F172A" lineHeight="1.2">
            Admin Signup
          </Heading>
          <Text color="#64748B" fontSize="14px" lineHeight="1.4">
            Create an administrator account for Manpower Management
          </Text>
        </Stack>

        <form onSubmit={handleSubmit}>
          <Stack spacing="10px" textAlign="left">
            <FormControl isRequired>
              <Text as="label" display="block" mb="1" fontSize="12px" fontWeight="600" color="#475569" htmlFor="admin-name">
                Admin Full Name
              </Text>
              <Input
                {...inputStyles}
                autoComplete="name"
                name="name"
                id="admin-name"
                placeholder="Enter full name"
                aria-label="Admin Full Name"
                maxLength={100}
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </FormControl>
            <FormControl isRequired>
              <Text as="label" display="block" mb="1" fontSize="12px" fontWeight="600" color="#475569" htmlFor="admin-email">
                Email Address
              </Text>
              <Input
                {...inputStyles}
                autoComplete="email"
                name="email"
                id="admin-email"
                type="email"
                placeholder="Email address"
                aria-label="Email Address"
                maxLength={254}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </FormControl>
            <FormControl isRequired>
              <Text as="label" display="block" mb="1" fontSize="12px" fontWeight="600" color="#475569" htmlFor="admin-phone">
                Mobile Number
              </Text>
              <Input
                {...inputStyles}
                autoComplete="tel"
                name="phone"
                id="admin-phone"
                type="tel"
                inputMode="tel"
                placeholder="Mobile number"
                aria-label="Mobile Number"
                maxLength={30}
                pattern="[+]?[0-9(). -]{7,30}"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </FormControl>
            <FormControl isRequired>
              <Text as="label" display="block" mb="1" fontSize="12px" fontWeight="600" color="#475569" htmlFor="admin-password">
                Password
              </Text>
              <Input
                {...inputStyles}
                autoComplete="new-password"
                name="password"
                id="admin-password"
                type="password"
                placeholder="At least 8 characters"
                aria-label="Password"
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </FormControl>
            <FormControl isRequired>
              <Text as="label" display="block" mb="1" fontSize="12px" fontWeight="600" color="#475569" htmlFor="admin-confirm-password">
                Confirm Password
              </Text>
              <Input
                {...inputStyles}
                autoComplete="new-password"
                name="confirmPassword"
                id="admin-confirm-password"
                type="password"
                placeholder="Confirm password"
                aria-label="Confirm password"
                minLength={8}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
            </FormControl>

            <Button
              type="submit"
              h="46px"
              mt="4px"
              borderRadius="10px"
              bg="linear-gradient(90deg, #5B5FEF 0%, #6366F1 50%, #818CF8 100%)"
              color="white"
              fontSize="14px"
              fontWeight="600"
              boxShadow="0 12px 24px -12px rgba(99, 102, 241, 0.65)"
              _hover={{ bg: 'linear-gradient(90deg, #4F46E5 0%, #5B5FEF 50%, #6366F1 100%)' }}
              isLoading={isSubmitting}
              loadingText="Creating admin account"
            >
              Create Admin Account
            </Button>

            <Text textAlign="center" fontSize="13px" color="#64748B">
              Already have an admin account?{' '}
              <Button
                variant="link"
                color="#6366F1"
                fontSize="13px"
                fontWeight="600"
                type="button"
                h="auto"
                minW="auto"
                onClick={() => navigate('/login')}
                _hover={{ color: '#4F46E5', textDecoration: 'none' }}
              >
                Sign in
              </Button>
            </Text>
          </Stack>
        </form>
      </Stack>
    </AuthLayout>
  );
}

export default SignupPage;