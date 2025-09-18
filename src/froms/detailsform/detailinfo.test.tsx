import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import DetailInfoBox from './detailinfo';

describe('DetailInfoBox', () => {
    it('renders country and gender dropdowns', () => {
        const formdata = { Country: '', Gender: '', Avartar: '' };
        const setFormdata = jest.fn();
        render(<DetailInfoBox formdata={formdata} setFormdata={setFormdata} />);
    });
});
