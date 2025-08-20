import { DataTable, Column } from "@/components/common/data-table";
import { SearchInput } from "@/components/common/search-input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Contact } from "@/lib/types";

interface ContactsTabProps {
  contacts: Contact[];
}

export function ContactsTab({ contacts }: ContactsTabProps) {
  const contactColumns: Column<Contact>[] = [
    {
      key: "name",
      header: "Name"
    },
    {
      key: "role",
      header: "Role",
      className: "w-32"
    },
    {
      key: "description",
      header: "Description"
    },
    {
      key: "notes",
      header: "Notes",
      render: (value) => (value as string) || "—"
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Contacts</h2>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Contact
        </Button>
      </div>
      
      <SearchInput placeholder="Search contacts..." className="max-w-md" />
      
      <DataTable
        data={contacts}
        columns={contactColumns}
        actions={[
          {
            label: "Edit",
            onClick: (contact) => console.log("Edit:", contact.id)
          },
          {
            label: "Delete",
            onClick: (contact) => console.log("Delete:", contact.id),
            variant: "destructive"
          }
        ]}
      />
    </div>
  );
}