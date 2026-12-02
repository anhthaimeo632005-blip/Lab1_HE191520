import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import student from './data/student';

test('renders profile and toggles student status', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: student.fullName })).toBeInTheDocument();
  expect(screen.getByText('Student ID: HE191520')).toBeInTheDocument();
  expect(screen.getByText('Total Friends: 5')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Switch to Offline' }));
  expect(screen.getByRole('status')).toHaveTextContent('Offline');
  fireEvent.click(screen.getByRole('button', { name: 'Switch to Online' }));
  expect(screen.getByRole('status')).toHaveTextContent('Online');
});

test('toggles follow for one friend only', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: 'Follow Nguyen Minh Anh' })).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(screen.getByRole('button', { name: 'Follow Nguyen Minh Anh' }));
  expect(screen.getByRole('button', { name: 'Unfollow Nguyen Minh Anh' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: 'Unfollow Tran Hoang Nam' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(screen.getByRole('button', { name: 'Unfollow Nguyen Minh Anh' }));
  expect(screen.getByRole('button', { name: 'Follow Nguyen Minh Anh' })).toHaveAttribute('aria-pressed', 'false');
});
