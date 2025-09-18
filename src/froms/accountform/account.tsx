import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import type { Account } from '../../models/Registration.tsx';


interface AccountInfoBoxProps {
    formdata: Account;
    setFormdata: React.Dispatch<React.SetStateAction<Account>>;
}

export default function BasicInfoBox(
    { formdata, setFormdata }: AccountInfoBoxProps
) {

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormdata((previnfo) => ({
            ...previnfo,
            [name]: value,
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
                id="Account_Email"
                label="Email"
                name='Email'
                value={formdata.Email}
                onChange={handleChange}
                sx={{ width: 300 }}
            />
            <TextField
                required
                id="Account_PassWord"
                label="PassWord"
                name='Password'
                type='password'
                value={formdata.Password}
                onChange={handleChange}
                sx={{ width: 300 }}
            />
        </Box>
    );
}
