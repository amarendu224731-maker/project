import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Checkbox, CircularProgress } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function TaskTable({ tasks, onUpdate, onDelete, loading }){
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');

  const startEdit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditDesc(task.description || '');
  };

  const saveEdit = async (id) => {
    if(!editTitle.trim()) return alert('Title required');
    await onUpdate(id, { title: editTitle.trim(), description: editDesc.trim() });
    setEditingId(null);
  };

  if(loading) return <CircularProgress />;
  if(!tasks || tasks.length===0) return <div>No tasks yet.</div>;

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell></TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map(task => (
            <TableRow key={task._id}>
              <TableCell padding="checkbox">
                <Checkbox checked={task.status==='Completed'} onChange={e=>onUpdate(task._id, { status: e.target.checked ? 'Completed' : 'Pending' })} />
              </TableCell>
              <TableCell>
                {editingId===task._id ?
                  <input value={editTitle} onChange={e=>setEditTitle(e.target.value)} /> :
                  <strong style={{textDecoration: task.status==='Completed' ? 'line-through' : 'none'}}>{task.title}</strong>
                }
              </TableCell>
              <TableCell>
                {editingId===task._id ?
                  <input value={editDesc} onChange={e=>setEditDesc(e.target.value)} /> :
                  task.description
                }
              </TableCell>
              <TableCell>{task.status}</TableCell>
              <TableCell>
                {editingId===task._id ? (
                  <>
                    <button onClick={()=>saveEdit(task._id)}>Save</button>
                    <button onClick={()=>setEditingId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <IconButton onClick={()=>startEdit(task)}><EditIcon /></IconButton>
                    <IconButton onClick={()=>{ if(window.confirm('Delete this task?')) onDelete(task._id); }}><DeleteIcon /></IconButton>
                  </>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
