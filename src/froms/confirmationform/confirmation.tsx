import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import type { BasicInfo, Account, Details } from '../../models/Registration.tsx';
import { Dayjs } from 'dayjs';


interface ConfirmationInfoBoxProps {
    basicInfo: BasicInfo;
    detailInfo: Details;
    accountInfo: Account;
}

export default function ConfirmationInfoBox({ basicInfo, detailInfo, accountInfo }: ConfirmationInfoBoxProps) {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 3,
                height: 'auto',
                width: '50vw',
                margin: 'auto',
                boxShadow: 3,
                borderRadius: 2,
                backgroundColor: 'background.paper',
                p: 4,
            }}
        >
            <h2>Confirmation</h2>
            <Box sx={{ width: '100%' }}>
                <h3>Basic Information</h3>
                <p><strong>First Name:</strong> {basicInfo.firstName}</p>
                <p><strong>Last Name:</strong> {basicInfo.lastName}</p>
                <p><strong>Date of Birth:</strong> {basicInfo.dateOfBirth ? basicInfo.dateOfBirth.format('YYYY-MM-DD') : ''}</p>
            </Box>
            <Box sx={{ width: '100%' }}>
                <h3>Details</h3>
                <p><strong>Country:</strong> {detailInfo.Country}</p>
                <p><strong>Gender:</strong> {detailInfo.Gender}</p>
                <p><strong>Avatar:</strong> {detailInfo.Avartar ? <img src={detailInfo.Avartar} alt="avatar" style={{ width: 60, height: 60, borderRadius: '50%' }} /> : 'N/A'}</p>
            </Box>
            <Box sx={{ width: '100%' }}>
                <h3>Account</h3>
                <p><strong>Email:</strong> {accountInfo.Email}</p>
                <p><strong>Password:</strong> {'*'.repeat(accountInfo.Password.length)}</p>
            </Box>
        </Box>
    );
}