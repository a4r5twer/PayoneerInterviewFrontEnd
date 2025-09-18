import { Dayjs } from 'dayjs';

export interface Registration {
    basicInfo: BasicInfo;
    details: Details;
    account: Account;
}
export interface BasicInfo {
    firstName: string;
    lastName: string;
    dateOfBirth: Dayjs | null;
}
export interface Details {
    Country: string;
    Gender: string;
    Avartar: string;
}
export interface Account {
    Email: string;
    Password: string;
}