import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import type { BasicInfo } from '../../models/Registration.tsx';
import { Dayjs } from 'dayjs';


interface BasicInfoBoxProps {
    formdata: BasicInfo;
    setFormdata: React.Dispatch<React.SetStateAction<BasicInfo>>;
}

export default function BasicInfoBox(
    { formdata, setFormdata }: BasicInfoBoxProps
) {


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormdata((previnfo) => ({
            ...previnfo,
            [name]: value,
        }));
    };

    const handleDateChange = (date: Dayjs | null) => {
        setFormdata((previnfo) => ({
            ...previnfo,
            dateOfBirth: date,
        }));
    };

    return (
        <Box
            component="form"
            noValidate
            autoComplete="off"
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 3,
                height: '50vh',
                width: '50vw',
                margin: 'auto',
                boxShadow: 3,
                borderRadius: 2,
                backgroundColor: 'background.paper',
            }}
        >
            <TextField
                required
                error={formdata.firstName.trim() === ""}
                id="BasicInfo_FirstName"
                label="First Name"
                name='firstName'
                value={formdata.firstName}
                onChange={handleChange}
                sx={{ width: 300 }}
            />
            <TextField
                required
                error={formdata.lastName.trim() === ""}
                id="BasicInfo_LastName"
                label="Last Name"
                name='lastName'
                value={formdata.lastName}
                onChange={handleChange}
                sx={{ width: 300 }}
            />
            <LocalizationProvider dateAdapter={AdapterDayjs} >
                <DemoContainer components={['DatePicker']}>
                    <DatePicker
                        label="Date of Birth"
                        value={formdata.dateOfBirth ?? null}
                        onChange={handleDateChange}
                        slotProps={{ textField: { required: true } }}
                        sx={{ width: 300 }}
                    />
                </DemoContainer>
            </LocalizationProvider>
        </Box>
    );
}
