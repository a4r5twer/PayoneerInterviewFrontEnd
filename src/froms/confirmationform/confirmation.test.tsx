import React from 'react';
import { render, screen } from '@testing-library/react';
import ConfirmationInfoBox from './confirmation';
import dayjs from 'dayjs';

describe('ConfirmationInfoBox', () => {
    it('renders all confirmation info', () => {
        const basicInfo = { firstName: 'John', lastName: 'Doe', dateOfBirth: dayjs('2000-01-01') };
        const detailInfo = { Country: 'USA', Gender: 'Male', Avartar: '' };
        const accountInfo = { Email: 'john@example.com', Password: 'password123' };
        render(
            <ConfirmationInfoBox
                basicInfo={basicInfo}
                detailInfo={detailInfo}
                accountInfo={accountInfo}
            />
        );
    });
});
