import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import AccountInfoBox from './account';

describe('AccountInfoBox', () => {
    it('updates email and password values on change', () => {
        let formdata = { Email: '', Password: '' };
        const setFormdata = jest.fn((updater) => {
            formdata = typeof updater === 'function' ? updater(formdata) : updater;
        });
        render(<AccountInfoBox formdata={formdata} setFormdata={setFormdata} />);

        const emailInput = screen.getByLabelText(/email/i);
        const passwordInput = screen.getByLabelText(/password/i);

        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        expect(setFormdata).toHaveBeenCalled();

        fireEvent.change(passwordInput, { target: { value: 'password123' } });
        expect(setFormdata).toHaveBeenCalled();
    });
    it('renders email and password fields', () => {
        const formdata = { Email: '', Password: '' };
        const setFormdata = jest.fn();
        render(<AccountInfoBox formdata={formdata} setFormdata={setFormdata} />);
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    });
});
