import React from 'react';
import { Box, IconButton } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function GridComponent({ rows, loading, columns, onEdit, onDelete }) {
  // Append Actions column to passed columns dynamically
  const actionColumn = {
    field: 'actions',
    headerName: 'Actions',
    sortable: false,
    flex: 1,
    renderCell: (params) => (
      <>
        <IconButton color="primary" onClick={() => onEdit(params.row.id)}>
          <EditIcon />
        </IconButton>
        <IconButton color="error" onClick={() => onDelete(params.row.id)}>
          <DeleteIcon />
        </IconButton>
      </>
    ),
  };

  const finalColumns = [...columns, actionColumn];

  return (
    <Box sx={{ minWidth: 900, height: 400 }}>
      <DataGrid
        rows={rows}
        columns={finalColumns}
        loading={loading}
        initialState={{
          pagination: { paginationModel: { pageSize: 5 } },
        }}
        pageSizeOptions={[5, 10]}
        disableRowSelectionOnClick
        sx={{
          bgcolor: 'white',
          border: 0,
          borderRadius: 1,
        }}
      />
    </Box>
  );
}
