
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { countries } from 'country-data-list';
import Box from '@mui/material/Box';
import type { Details } from '../../models/Registration';
const countryNameList = countries.all.map((country) => country.name);


interface DetailInfoBoxProps {
    formdata: Details;
    setFormdata: React.Dispatch<React.SetStateAction<Details>>;
}


export default function DetailInfoBox({ formdata, setFormdata }: DetailInfoBoxProps) {
    // Extract all country names from the imported countries data
    const allCountry = Array.isArray(countries)
        ? countries.map((c: any) => c.name).filter(Boolean)
        : (Array.isArray((countries as any).all)
            ? (countries as any).all.map((c: any) => c.name).filter(Boolean)
            : []);
    const allGender = ["Male", "Female"];

    const handleChangeOnCountry = (_event: React.SyntheticEvent<Element, Event>, value: string | null) => {
        setFormdata((previnfo) => ({
            ...previnfo,
            Country: value || ""
        }));
    };
    // Handle avatar file upload and convert to base64
    const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files && event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormdata((previnfo) => ({
                    ...previnfo,
                    Avartar: reader.result as string,
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleChangeOnGender = (_event: React.SyntheticEvent<Element, Event>, value: string | null) => {
        setFormdata((previnfo) => ({
            ...previnfo,
            Gender: value || ""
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
            <Autocomplete
                options={allCountry}
                value={formdata.Country || null}
                onChange={handleChangeOnCountry}
                renderInput={(params) => <TextField {...params} label="Country" variant="outlined" required />}
                sx={{ width: 300 }}
            />
            <Autocomplete
                options={allGender}
                value={formdata.Gender || null}
                onChange={handleChangeOnGender}
                renderInput={(params) => <TextField {...params} label="Gender" variant="outlined" required />}
                sx={{ width: 300 }}
            />

            <input
                accept="image/*"
                style={{ display: 'none' }}
                id="avatar-upload"
                type="file"
                onChange={handleAvatarChange}
            />
            <label htmlFor="avatar-upload">
                <Button variant="contained" component="span" sx={{ mt: 2 }}>
                    Upload Avatar
                </Button>
            </label>
            {formdata.Avartar && (
                <Avatar
                    src={formdata.Avartar}
                    alt="Avatar Preview"
                    sx={{ width: 80, height: 80, mt: 2 }}
                />
            )}
        </Box>

    );
}