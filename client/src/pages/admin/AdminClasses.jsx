import { useClasses } from '@/hooks/useClasses';
import { Spinner } from '@/components/ui/spinner';
import Section from '@/components/Section';
import { useEffect, useState } from 'react';
import api from '@/api/axios';
import AdminClassTable from '@/components/AdminClassTable';
import AdminCreateClassDialog from '@/components/AdminCreateClassDialog';
import { Button } from '@/components/ui/button';
import AdminUpdateClassDialog from '@/components/AdminUpdateClassDialog';

function AdminClasses() {
  const { classes, isLoading, error, fetchClasses } = useClasses({
    limit: 20,
    sort: 'startAt',
  });
  const [deleteError, setDeleteError] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState('');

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

        <Button onClick={() => setIsCreateDialogOpen(true)}>
          + Create Class
        </Button>
        <AdminCreateClassDialog
          isCreateDialogOpen={isCreateDialogOpen}
          setIsCreateDialogOpen={setIsCreateDialogOpen}
          fetchClasses={fetchClasses}
        />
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
          <AdminClassTable
            deleteId={deleteId}
            onHandleDelete={handleDelete}
            classes={classes}
            selectedClass={selectedClass}
            setSelectedClass={setSelectedClass}
          />
          <AdminUpdateClassDialog
            setSelectedClass={setSelectedClass}
            selectedClass={selectedClass}
            classes={classes}
            fetchClasses={fetchClasses}
          />
        </div>
      )}
    </Section>
  );
}

export default AdminClasses;
