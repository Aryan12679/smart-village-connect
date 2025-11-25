import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

interface StatusUpdateDialogProps {
  complaint: any;
  open: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

export function StatusUpdateDialog({
  complaint,
  open,
  onClose,
  onUpdate,
}: StatusUpdateDialogProps) {
  const [status, setStatus] = useState(complaint.status);
  const [note, setNote] = useState("");
  const [updates, setUpdates] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (open && complaint) {
      fetchUpdates();
      setStatus(complaint.status);
    }
  }, [open, complaint]);

  const fetchUpdates = async () => {
    const { data } = await supabase
      .from("complaint_updates")
      .select("*, updated_by_profile:profiles!complaint_updates_updated_by_fkey(full_name)")
      .eq("complaint_id", complaint.id)
      .order("created_at", { ascending: false });

    if (data) {
      setUpdates(data);
    }
  };

  const handleUpdateStatus = async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) throw new Error("Not authenticated");

      // Update complaint status
      const { error: updateError } = await supabase
        .from("complaints")
        .update({ status })
        .eq("id", complaint.id);

      if (updateError) throw updateError;

      // Add update record
      const { error: insertError } = await supabase
        .from("complaint_updates")
        .insert({
          complaint_id: complaint.id,
          updated_by: user.id,
          status,
          note,
        });

      if (insertError) throw insertError;

      toast({
        title: "Success",
        description: "Complaint status updated successfully",
      });

      onUpdate();
      onClose();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-warning text-white";
      case "in_progress":
        return "bg-info text-white";
      case "resolved":
        return "bg-success text-white";
      default:
        return "default";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Complaint Details
            <Badge className={getStatusColor(complaint.status)}>
              {complaint.status.replace("_", " ")}
            </Badge>
          </DialogTitle>
          <DialogDescription>
            {complaint.ticket_id} • {complaint.category} • {complaint.village}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Complaint Details */}
          <div className="space-y-3">
            <div>
              <Label className="text-xs text-muted-foreground">Title</Label>
              <p className="font-medium">{complaint.title}</p>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Description</Label>
              <p className="text-sm text-foreground">{complaint.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-muted-foreground">Priority</Label>
                <Badge variant={complaint.priority === "high" ? "destructive" : "default"}>
                  {complaint.priority}
                </Badge>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Submitted</Label>
                <p className="text-sm">{new Date(complaint.created_at).toLocaleString()}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Status Update Section */}
          <div className="space-y-4">
            <Label>Update Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>

            <div className="space-y-2">
              <Label htmlFor="note">Add Note</Label>
              <Textarea
                id="note"
                placeholder="Add update notes or resolution details..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
              />
            </div>

            <Button onClick={handleUpdateStatus} disabled={loading} className="w-full">
              {loading ? "Updating..." : "Update Status"}
            </Button>
          </div>

          <Separator />

          {/* Timeline */}
          <div className="space-y-3">
            <Label>Timeline</Label>
            {updates.length === 0 ? (
              <p className="text-sm text-muted-foreground">No updates yet</p>
            ) : (
              <div className="space-y-3">
                {updates.map((update) => (
                  <div
                    key={update.id}
                    className="border-l-2 border-primary pl-4 py-2 space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(update.status)} variant="outline">
                        {update.status.replace("_", " ")}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(update.created_at).toLocaleString()}
                      </span>
                    </div>
                    {update.note && (
                      <p className="text-sm text-foreground">{update.note}</p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      By {update.updated_by_profile?.full_name || "Unknown"}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}