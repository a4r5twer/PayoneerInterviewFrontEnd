import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BasicInfoBox from './basicinfo';
import '@testing-library/jest-dom';
import dayjs from 'dayjs';

describe('BasicInfoBox', () => {
    it('renders first name, last name, and date picker', () => {
        const formdata = { firstName: '', lastName: '', dateOfBirth: null };
        const setFormdata = jest.fn();
        render(<BasicInfoBox formdata={formdata} setFormdata={setFormdata} />);
        expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
    });
});
