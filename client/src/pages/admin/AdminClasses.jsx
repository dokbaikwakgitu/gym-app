import { useClasses } from '@/hooks/useClasses';
import { Spinner } from '@/components/ui/spinner';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import Section from '@/components/Section';
import { useEffect, useState } from 'react';
import api from '@/api/axios';

function AdminClasses() {
  const { classes, isLoading, error, fetchClasses } = useClasses({
    limit: 20,
    sort: 'startAt',
  });
  const [deleteError, setDeleteError] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  async function handleDelete(id) {
    try {
      setDeleteError('');
      setDeleteId(id);
      await api.delete(`/classes/${id}`);
      await fetchClasses();
    } catch (error) {
      setDeleteError(
        error?.response?.data?.message ||
          'There is something wrong. While Deleting',
      );
    } finally {
      setDeleteId(null);
    }
  }

  return (
    <Section>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Manage Classes
          </h1>
          <p className="text-sm text-muted-foreground">
            Create, view, and remove scheduled gym classes.
          </p>
        </div>

        <Button>+ Create Class</Button>
      </div>

      {isLoading && (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Spinner className="size-10" />
        </div>
      )}

      {error && <p className="text-sm text-destructive mb-2">{error}</p>}
      {deleteError && (
        <p className="text-sm text-destructive mb-2">{deleteError}</p>
      )}

      {!isLoading && !error && (
        <div className="rounded-md border bg-background shadow-sm">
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
                  <TableRow key={item.id}>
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
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </Section>
  );
}

export default AdminClasses;
