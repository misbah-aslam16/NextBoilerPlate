'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from '../../store/slices/authSlice';
import { useRouter } from 'next/navigation';
import { useTheme } from '../../providers/ThemeProvider';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const router = useRouter();
  const { getColor, getColorWithOpacity, getBorderRadius, getShadow } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginStart());
    try {
      // Simulate API call
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (response.ok) {
        const user = await response.json();
        dispatch(loginSuccess(user));
        router.push('/dashboard');
      } else {
        dispatch(loginFailure('Invalid credentials'));
      }
    } catch (err) {
      dispatch(loginFailure('Login failed'));
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: getColor('background.secondary') }}
    >
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2
            className="mt-6 text-center text-3xl font-extrabold"
            style={{ color: getColor('text.primary') }}
          >
            Sign in to your account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div
            className="rounded-md shadow-sm -space-y-px"
            style={{ boxShadow: getShadow('sm') }}
          >
            <div>
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border text-gray-900 rounded-t-md focus:outline-none focus:ring-2 focus:z-10 sm:text-sm"
                style={{
                  borderColor: getColor('border.light'),
                  color: getColor('text.primary'),
                  borderTopLeftRadius: getBorderRadius('md'),
                  borderTopRightRadius: getBorderRadius('md'),
                }}
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={(e) => {
                  e.target.style.borderColor = getColor('primary.500');
                  e.target.style.boxShadow = `0 0 0 2px ${getColorWithOpacity('primary.500', 0.2)}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = getColor('border.light');
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border text-gray-900 rounded-b-md focus:outline-none focus:ring-2 focus:z-10 sm:text-sm"
                style={{
                  borderColor: getColor('border.light'),
                  color: getColor('text.primary'),
                  borderBottomLeftRadius: getBorderRadius('md'),
                  borderBottomRightRadius: getBorderRadius('md'),
                }}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={(e) => {
                  e.target.style.borderColor = getColor('primary.500');
                  e.target.style.boxShadow = `0 0 0 2px ${getColorWithOpacity('primary.500', 0.2)}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = getColor('border.light');
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>
          {error && (
            <p
              className="text-sm"
              style={{ color: getColor('error.500') }}
            >
              {error}
            </p>
          )}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white focus:outline-none focus:ring-2 focus:ring-offset-2"
              style={{
                backgroundColor: loading ? getColor('gray.400') : getColor('primary.600'),
                borderRadius: getBorderRadius('md'),
                color: getColor('text.inverse'),
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.backgroundColor = getColor('primary.700');
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.backgroundColor = getColor('primary.600');
                }
              }}
              onFocus={(e) => {
                e.target.style.boxShadow = `0 0 0 2px ${getColorWithOpacity('primary.500', 0.5)}`;
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = 'none';
              }}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
          <div className="text-center">
            <a
              href="/signup"
              className="font-medium"
              style={{
                color: getColor('primary.600'),
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                e.target.style.color = getColor('primary.700');
              }}
              onMouseLeave={(e) => {
                e.target.style.color = getColor('primary.600');
              }}
            >
              Don't have an account? Sign up
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
