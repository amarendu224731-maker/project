import React, { useEffect, useState } from 'react';
import { Container, Paper, Typography, Box, TextField, MenuItem, Button, Stack, Badge } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import api from './api';
import TaskForm from './components/TaskForm';
import TaskTable from './components/TaskTable';

export default function App(){
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const fetchTasks = async () => {
    try{
      setLoading(true);
      const params = {};
      if(filter !== 'All') params.status = filter;
      if(query) params.q = query;
      const res = await api.get('/tasks', { params });
      setTasks(res.data || []);
    }catch(err){
      console.error(err);
    }finally{
      setLoading(false);
    }
  };

  useEffect(()=>{ fetchTasks(); }, [filter, query]);

  const addTask = async (task) => {
    const res = await api.post('/tasks', task);
    setTasks(prev => [res.data, ...prev]);
  };

  const updateTask = async (id, patch) => {
    const res = await api.put(`/tasks/${id}`, patch);
    setTasks(prev => prev.map(t => t._id===id ? res.data : t));
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    setTasks(prev => prev.filter(t => t._id !== id));
  };

  const counts = tasks.reduce((acc, t) => {
    if(t.status === 'Completed') acc.completed++;
    else acc.pending++;
    return acc;
  }, { completed:0, pending:0 });

  return (
    <Container maxWidth="md" sx={{mt:4}}>
      <Paper sx={{p:3}}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5">MERN Task Manager</Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Badge badgeContent={counts.pending} color="warning">Pending</Badge>
            <Badge badgeContent={counts.completed} color="success">Completed</Badge>
          </Stack>
        </Box>

        <Box mb={2}>
          <Stack direction={{xs:'column', sm:'row'}} spacing={2}>
            <TextField select value={filter} onChange={e=>setFilter(e.target.value)} size="small" sx={{minWidth:140}}>
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
            </TextField>
            <TextField placeholder="Search title or description" value={query} onChange={e=>setQuery(e.target.value)} size="small" fullWidth />
            <Button variant="contained" startIcon={<AddIcon />}>New Task</Button>
          </Stack>
        </Box>

        <TaskForm onAdd={addTask} />

        <TaskTable tasks={tasks} onUpdate={updateTask} onDelete={deleteTask} loading={loading} />
      </Paper>
    </Container>
  );
}
