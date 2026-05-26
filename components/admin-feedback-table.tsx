"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { getCategoryDesign } from "@/app/data/category-data";
import { Badge } from "./ui/badge";
import { Edit, Save, ThumbsUp, User, X } from "lucide-react";
import { STATUS_GROUPS, STATUS_ORDER } from "@/app/data/status-data";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { toast } from "sonner";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function AdminFeedbackTable({ posts }: { posts: any[] }) {
  const [editingPostId, setEditingPostId] = useState<number | null>(null);
  const [postStatus, setPostStatus] = useState<Record<number, string>>(
    Object.fromEntries(posts.map((post) => [post.id, post.status])),
  );
  const [originalStatus, setOriginalStatus] = useState<Record<number, string>>(
    {},
  );

  const handleStatusChange = (postId: number, newStatus: string) => {
    setPostStatus((prev) => ({
      ...prev,
      [postId]: newStatus,
    }));
  };

  const startEditing = (postId: number) => {
    setOriginalStatus((prev) => ({
      ...prev,
      [postId]: postStatus[postId],
    }));
    setEditingPostId(postId);
  };
  const cancelEditing = (postId: number) => {
    if (originalStatus[postId]) {
      setPostStatus((prev) => ({
        ...prev,
        [postId]: originalStatus[postId],
      }));
    }
    setEditingPostId(null);
  };

  const saveStatus = async (postId: number) => {
    // Show loading toast
    const loadingToast = toast.loading("Saving status...");
    try {
      const response = await fetch(`/api/feedback/${postId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: postStatus[postId] }),
      });

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      // Dismiss the loading toast
      toast.dismiss(loadingToast);
      toast.success("Feedback status updated successfully!");
      setEditingPostId(null);
    } catch (error) {
      console.error("Failed to update status: ", error);
      toast.dismiss(loadingToast);
      toast.error("failed to update feedback status, Please try again.");
    }
  };

  const getStatusIcon = (status: string) => {
    const statusGroup = STATUS_GROUPS[status as keyof typeof STATUS_GROUPS];
    if (!statusGroup) return null;
    const Icon = statusGroup.icon;
    return <Icon className="h-3 w-3 mr-1" />;
  };
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg sm:text-xl">Manage Feedback</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="w-full overflow-x-auto -mx-6 px-6">
          <Table className="w-full">
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs sm:text-sm">Title</TableHead>
                <TableHead className="text-xs sm:text-sm hidden sm:table-cell">Category</TableHead>
                <TableHead className="text-xs sm:text-sm">Votes</TableHead>
                <TableHead className="text-xs sm:text-sm hidden md:table-cell">Author</TableHead>
                <TableHead className="text-xs sm:text-sm">Status</TableHead>
                <TableHead className="text-xs sm:text-sm">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post) => {
                const isEditing = editingPostId === post.id;
                const currentStatus = postStatus[post.id];
                const categoryDesign = getCategoryDesign(post.category);
                const CategoryIcon = categoryDesign.icon;

                return (
                  <TableRow key={post.id} className="h-auto sm:h-[70px]">
                    <TableCell className="font-medium text-xs sm:text-sm max-w-xs truncate align-middle">
                      {post.title}
                    </TableCell>
                    <TableCell className="align-middle hidden sm:table-cell">
                      <Badge
                        variant="outline"
                        className={`${categoryDesign.border} ${categoryDesign.text} text-xs`}
                      >
                        <CategoryIcon className="h-3 w-3" />
                        {post.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="align-middle text-xs sm:text-sm">
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="h-3 w-3" />
                        {post.votes.length}
                      </div>
                    </TableCell>
                    <TableCell className="align-middle hidden md:table-cell text-xs sm:text-sm">
                      <div className="flex items-center gap-2">
                        <User className="h-3 w-3" />
                        <span className="truncate max-w-[100px]">
                          {post.author.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="align-middle">
                      {isEditing ? (
                        <>
                          <Select
                            value={currentStatus}
                            onValueChange={(value) => {
                              if (value) {
                                handleStatusChange(post.id, value);
                              }
                            }}
                          >
                            <SelectTrigger className="w-[120px] sm:w-[140px] h-8 sm:h-9 text-xs sm:text-sm">
                              <SelectValue>
                                <div className="flex items-center text-xs sm:text-sm">
                                  {getStatusIcon(currentStatus)}
                                  {
                                    STATUS_GROUPS[
                                      currentStatus as keyof typeof STATUS_GROUPS
                                    ]?.title
                                  }
                                </div>
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              {STATUS_ORDER.map((status) => {
                                const statusGroup =
                                  STATUS_GROUPS[
                                    status as keyof typeof STATUS_GROUPS
                                  ];
                                const Icon = statusGroup.icon;
                                return (
                                  <SelectItem key={status} value={status} className="text-xs sm:text-sm">
                                    <div className="flex items-center gap-2">
                                      <Icon className="h-4 w-4" />
                                      {statusGroup.title}
                                    </div>
                                  </SelectItem>
                                );
                              })}
                            </SelectContent>
                          </Select>
                        </>
                      ) : (
                        <Badge
                          variant="outline"
                          className={`flex items-center px-2 gap-2 text-xs ${
                            STATUS_GROUPS[
                              currentStatus as keyof typeof STATUS_GROUPS
                            ]?.countColor
                          }`}
                        >
                          {getStatusIcon(currentStatus)}
                          {
                            STATUS_GROUPS[
                              currentStatus as keyof typeof STATUS_GROUPS
                            ]?.title
                          }
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="align-middle">
                      {isEditing ? (
                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            onClick={() => saveStatus(post.id)}
                            className="gap-1 h-7 sm:h-8 text-xs px-2 sm:px-3"
                          >
                            <Save className="h-3 w-3" />
                            <span className="hidden sm:inline">Save</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => cancelEditing(post.id)}
                            className="gap-1 h-7 sm:h-8 text-xs px-2"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ) : (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => startEditing(post.id)}
                            className="gap-1 h-7 sm:h-8 text-xs px-2 sm:px-3"
                          >
                            <Edit className="h-3 w-3" />
                            <span className="hidden sm:inline">Edit</span>
                          </Button>
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}