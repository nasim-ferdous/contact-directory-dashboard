"use client";
import useContacts from "@/hooks/useContacts";
import React from "react";
import LoadingSkeleton from "../loading/LoadingSkeleton";
import { Button } from "../ui/button";
import { Plus, Trash2, Mail, Building2 } from "lucide-react"; // Added icons for card detail
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import ContactModal from "../contactModal/ContactModal";
import { toast } from "sonner";
import { Card, CardContent } from "../ui/card";

const Dashboard = () => {
  const { contacts, isLoading, deleteMutation } = useContacts();

  const handleDelete = (user) => {
    deleteMutation.mutate(user.id, {
      onSuccess: () => {
        toast.success(`${user.name} will be deleted soon`);
      },
      onError: () => {
        toast.error("Failed to delete contact");
      },
    });
  };

  if (isLoading) return <LoadingSkeleton />;

  return (
    <main className="p-4 md:p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-blue-500">
          Contact Directory
        </h1>
        <ContactModal
          trigger={
            <Button className="bg-blue-600 hover:bg-blue-700 hover:cursor-pointer">
              <Plus className="mr-2 h-4 w-4" /> Add Contact
            </Button>
          }
        />
      </div>

      {/* --- MOBILE VIEW: Visible on small screens, hidden on md+ --- */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {contacts?.map((user) => (
          <Card
            key={user.id}
            className="bg-[#1c1c1c] border-zinc-800 text-white"
          >
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-lg font-bold text-blue-400">
                    {user.name}
                  </h2>
                  <div className="flex items-center text-sm text-zinc-400 mt-1">
                    <Mail className="h-3 w-3 mr-2" /> {user.email}
                  </div>
                  <div className="flex items-center text-sm text-zinc-400 mt-1">
                    <Building2 className="h-3 w-3 mr-2" />{" "}
                    {user.company?.name || "Freelance"}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-red-400 hover:text-red-500 hover:bg-red-500/10"
                  onClick={() => handleDelete(user)}
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* --- DESKTOP VIEW: Hidden on mobile, visible on md+ --- */}
      <div className="hidden md:block rounded-md border border-zinc-800 bg-[#1c1c1c]">
        <Table>
          <TableHeader className="bg-zinc-900">
            <TableRow className="hover:bg-zinc-900 border-zinc-800">
              <TableHead className="text-zinc-400">Name</TableHead>
              <TableHead className="text-zinc-400">Email</TableHead>
              <TableHead className="text-zinc-400">Company</TableHead>
              <TableHead className="text-right text-zinc-400">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contacts?.map((user) => (
              <TableRow
                key={user.id}
                className="border-zinc-800 hover:bg-zinc-900/50"
              >
                <TableCell className="font-medium text-zinc-200">
                  {user.name}
                </TableCell>
                <TableCell className="text-zinc-300">{user.email}</TableCell>
                <TableCell className="text-zinc-300">
                  {user.company?.name || "Freelance"}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-red-400 hover:text-red-500 hover:cursor-pointer hover:bg-red-500/10"
                    disabled={deleteMutation.isPending}
                    onClick={() => handleDelete(user)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
};

export default Dashboard;
