import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from './ui/button';
import { useClasses } from '@/hooks/useClasses';
import { useState } from 'react';
import AdminUpdateClassDialog from './AdminUpdateClassDialog';

function AdminClassTable({
  deleteId,
  onHandleDelete,
  classes,
  setSelectedClass,
}) {
  return (
    <>
      <Table>
        <TableHeader className="bg-accent">
          <TableRow>
            <TableHead>Class</TableHead>
            <TableHead>Instructor</TableHead>
            <TableHead>Date & Time</TableHead>
            <TableHead>Spots</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {classes.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-24 text-center text-muted-foreground"
              >
                No classes scheduled yet.
              </TableCell>
            </TableRow>
          ) : (
            classes.map((item) => (
              <TableRow
                key={item.id}
                className="cursor-pointer"
                onClick={() => setSelectedClass(item)}
              >
                <TableCell className="font-medium">
                  {item.title || item.name}
                </TableCell>
                <TableCell>{item.instructorName}</TableCell>
                <TableCell>
                  {new Date(item.startAt).toLocaleString([], {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </TableCell>
                <TableCell>
                  {item._count?.bookings ?? 0} / {item.capacity}
                </TableCell>
                <TableCell>
                  {item.isLadiesOnly ? 'Ladies Only' : 'Open'}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="destructive"
                    size="sm"
                    value={item.value}
                    disabled={deleteId === item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onHandleDelete(item.id);
                    }}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </>
  );
}

export default AdminClassTable;
