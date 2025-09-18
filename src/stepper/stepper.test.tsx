import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import HorizontalLinearStepper from './stepper';
import '@testing-library/jest-dom';

describe('HorizontalLinearStepper', () => {
    it('renders all steps', () => {
        render(<HorizontalLinearStepper />);
        expect(screen.getByText(/basic info/i)).toBeInTheDocument();
        expect(screen.getByText(/details/i)).toBeInTheDocument();
        expect(screen.getByText(/account/i)).toBeInTheDocument();
        expect(screen.getByText(/confirmation/i)).toBeInTheDocument();
    });

    it('moves to next step on Next click', () => {
        render(<HorizontalLinearStepper />);
        const nextButton = screen.getByRole('button', { name: /next/i });
        fireEvent.click(nextButton);
        // Should show error alert for empty fields
        expect(screen.getByText(/please fill all the fields/i)).toBeInTheDocument();
    });
});
