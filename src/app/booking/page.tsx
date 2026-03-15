import React from 'react';
import { TextField, Select, MenuItem, Button } from '@mui/material';
import DateReserve from '../../components/DateReserve';

export default function Booking() {
  return (
    <main className="min-h-screen bg-[#FDFBFB] pt-28 pb-10 px-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-[#704F54] font-serif mb-8">Venue Booking</h1>
      
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md space-y-6">
  
        <TextField 
          variant="standard" 
          name="Name-Lastname" 
          label="Name-Lastname" 
          fullWidth 
        />

        <TextField 
          variant="standard" 
          name="Contact-Number" 
          label="Contact-Number" 
          fullWidth 
        />

        <Select 
          variant="standard" 
          id="venue" 
          name="venue"
          defaultValue="Bloom"
          fullWidth
        >
          <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>
          <MenuItem value="Spark">Spark Space</MenuItem>
          <MenuItem value="GrandTable">The Grand Table</MenuItem>
        </Select>

        <div className="pt-2">
          <DateReserve />
        </div>

        <Button 
          variant="contained" 
          name="Book Venue"
          className="bg-[#704F54] hover:bg-[#5a3f43] text-white w-full mt-4"
        >
          Book Venue
        </Button>

      </div>
    </main>
  );
}