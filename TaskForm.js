import React, { useState } from 'react';
import { Box, TextField, Button } from '@mui/material';

export default function TaskForm({ onAdd }){
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if(!title.trim()) return alert('Title required');
    await onAdd({ title: title.trim(), description: description.trim() });
    setTitle(''); setDescription('');
  };

  return (
    <Box component="form" onSubmit={submit} mb={2} display="flex" gap={2}>
      <TextField label="Title" value={title} onChange={e=>setTitle(e.target.value)} fullWidth size="small" />
      <TextField label="Description" value={description} onChange={e=>setDescription(e.target.value)} fullWidth size="small" />
      <Button type="submit" variant="contained">Add</Button>
    </Box>
  );
}
