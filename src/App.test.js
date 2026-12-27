import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

// user-event 13 resolves its own copy of @testing-library/dom, whose events are
// not wrapped in React's act(); wrap them here so state updates are flushed.
const click = (element) => act(() => userEvent.click(element));
const type = (element, text) => act(() => userEvent.type(element, text));

const THANKS = "Thanks, we'll get back to you within one business day.";

test('renders the bakery name heading and tagline', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: 'Rise & Crumb' })
  ).toBeInTheDocument();
  expect(screen.getByText('Fresh bread, baked every morning')).toBeInTheDocument();
});

test('renders six menu items with prices', () => {
  render(<App />);
  const menu = document.getElementById('menu');
  const items = within(menu).getAllByRole('listitem');
  expect(items).toHaveLength(6);
  ['£5.50', '£2.80', '£3.20', '£5.00', '£3.00', '£3.50'].forEach((price) => {
    expect(within(menu).getByText(price)).toBeInTheDocument();
  });
  expect(within(menu).getByText('Sourdough Loaf')).toBeInTheDocument();
});

test('nav links point to the page sections', () => {
  render(<App />);
  const nav = screen.getByRole('navigation');
  expect(within(nav).getByRole('link', { name: 'Menu' })).toHaveAttribute('href', '#menu');
  expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
  expect(within(nav).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact');
  ['menu', 'about', 'contact'].forEach((id) => {
    expect(document.getElementById(id)).toBeInTheDocument();
  });
});

test('submitting empty fields shows all errors and no thanks message', () => {
  render(<App />);
  click(screen.getByRole('button', { name: 'Send' }));
  expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
  expect(screen.getByText('Please enter your email address.')).toBeInTheDocument();
  expect(screen.getByText('Please enter a message.')).toBeInTheDocument();
  expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');
  expect(screen.queryByText(THANKS)).not.toBeInTheDocument();
});

test('whitespace-only fields are treated as empty', () => {
  render(<App />);
  type(screen.getByLabelText('Name'), '   ');
  click(screen.getByRole('button', { name: 'Send' }));
  expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
});

test('an email without a domain dot shows the invalid email error', () => {
  render(<App />);
  type(screen.getByLabelText('Email'), 'jane@bakery');
  click(screen.getByRole('button', { name: 'Send' }));
  expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
  expect(screen.getByLabelText('Email')).toHaveAccessibleDescription(
    'Please enter a valid email address.'
  );
});

test('correcting a field removes its error', () => {
  render(<App />);
  click(screen.getByRole('button', { name: 'Send' }));
  type(screen.getByLabelText('Name'), 'Jane');
  expect(screen.queryByText('Please enter your name.')).not.toBeInTheDocument();
  expect(screen.getByText('Please enter a message.')).toBeInTheDocument();
});

test('a valid submit shows thanks and clears the fields', () => {
  render(<App />);
  const name = screen.getByLabelText('Name');
  const email = screen.getByLabelText('Email');
  const message = screen.getByLabelText('Message');
  type(name, 'Jane');
  type(email, 'a@b.co');
  type(message, 'Do you take orders?');
  click(screen.getByRole('button', { name: 'Send' }));

  expect(screen.getByRole('status')).toHaveTextContent(THANKS);
  expect(name).toHaveValue('');
  expect(email).toHaveValue('');
  expect(message).toHaveValue('');

  type(name, 'J');
  expect(screen.queryByText(THANKS)).not.toBeInTheDocument();
});
