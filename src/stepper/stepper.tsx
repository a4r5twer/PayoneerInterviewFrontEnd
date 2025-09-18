import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import BasicInfoBox from '../froms/basicinfoform/basicinfo.tsx';
import DetailInfoBox from '../froms/detailsform/detailinfo.tsx';
import AccountInfoBox from '../froms/accountform/account.tsx';
import Confirmation from '../froms/confirmationform/confirmation.tsx';
import type { Registration, BasicInfo, Details, Account } from '../models/Registration.tsx';
import dayjs, { Dayjs } from 'dayjs';
import { Alert, Snackbar } from '@mui/material';
const steps = ['Basic Info', 'Details', 'Account', 'Confirmation'];

export default function HorizontalLinearStepper() {

    // State for error/success messages
    const [alert, setAlert] = React.useState<{ open: boolean, message: string, severity: 'error' | 'success' }>({ open: false, message: '', severity: 'error' });
    const handleAlertClose = () => setAlert(a => ({ ...a, open: false }));

    const [basicInfo, setBasicInfo] = React.useState<BasicInfo>({
        firstName: "",
        lastName: "",
        dateOfBirth: null,
    });

    const [details, setDetails] = React.useState<Details>({
        Country: "",
        Gender: "",
        Avartar: ""
    });

    const [account, setAccount] = React.useState<Account>({
        Email: "",
        Password: ""
    });
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



    //HOOK control over stepper
    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set<number>());


    const isStepOptional = (step: number) => {
        return step === 1;
    };

    const isStepSkipped = (step: number) => {
        return skipped.has(step);
    };

    const handleNext = () => {
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }
        if (activeStep === 0) {
            if (basicInfo.firstName.trim() === "" || basicInfo.lastName.trim() === "" || basicInfo.dateOfBirth === null) {
                setAlert({ open: true, message: "Please fill all the fields", severity: 'error' });
                return;
            }
        }
        if (activeStep === 1) {
            if (details.Country.trim() === "" || details.Gender.trim() === "") {
                setAlert({ open: true, message: "Please fill all the fields", severity: 'error' });
                return;
            }
        }
        if (activeStep === 2) {
            if (!emailRegex.test(account.Email)) {
                setAlert({ open: true, message: "Please enter a valid email", severity: 'error' });
                return;
            }
            if (account.Password.length < 8) {
                setAlert({ open: true, message: "Password must be at least 8 characters long", severity: 'error' });
                return;
            }
        }
        if (activeStep === 3) {
            var formdata: Registration = {
                basicInfo: basicInfo,
                details: details,
                account: account
            };
            setAlert({ open: true, message: "Form submitted successfully! Payload: " + JSON.stringify(formdata, null, 2), severity: 'success' });
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            // You probably want to guard against something like this,
            // it should never occur unless someone's actively trying to break something.
            throw new Error("You can't skip a step that isn't optional.");
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values());
            newSkipped.add(activeStep);
            return newSkipped;
        });
    };

    const handleReset = () => {
        setActiveStep(0);
    };

    return (
        <Box sx={{ width: '100%' }}>
            <Snackbar open={alert.open} autoHideDuration={6000} onClose={handleAlertClose} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
                <Alert onClose={handleAlertClose} severity={alert.severity} sx={{ width: '100%' }}>
                    {alert.message}
                </Alert>
            </Snackbar>
            <Stepper activeStep={activeStep}>
                {steps.map((label, index) => {
                    const stepProps: { completed?: boolean } = {};
                    const labelProps: {
                        optional?: React.ReactNode;
                    } = {};
                    if (isStepSkipped(index)) {
                        stepProps.completed = false;
                    }
                    return (
                        <Step key={label} {...stepProps}>
                            <StepLabel {...labelProps}>{label}</StepLabel>
                        </Step>
                    );
                })}
            </Stepper>
            {activeStep === steps.length ? (
                <React.Fragment>
                    <Typography sx={{ mt: 2, mb: 1 }}>
                        All steps completed - you&apos;re finished
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                        <Box sx={{ flex: '1 1 auto' }} />
                        <Button onClick={handleReset}>Reset</Button>
                    </Box>
                </React.Fragment>
            ) : (
                <React.Fragment>
                    <Box>
                        {activeStep === 0 && <BasicInfoBox formdata={basicInfo} setFormdata={setBasicInfo} />}
                        {activeStep === 1 && <DetailInfoBox formdata={details} setFormdata={setDetails} />}
                        {activeStep === 2 && <AccountInfoBox formdata={account} setFormdata={setAccount} />}
                        {activeStep === 3 && <Confirmation basicInfo={basicInfo} detailInfo={details} accountInfo={account} />}
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                        <Button
                            color="inherit"
                            disabled={activeStep === 0}
                            onClick={handleBack}
                            sx={{ mr: 1 }}
                        >
                            Back
                        </Button>
                        <Box sx={{ flex: '1 1 auto' }} />
                        <Button onClick={handleNext}>
                            {activeStep === steps.length - 1 ? 'Submit' : 'Next'}
                        </Button>
                    </Box>
                </React.Fragment>
            )}
        </Box>
    );
}