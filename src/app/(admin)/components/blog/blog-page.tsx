import { Grid, Stack } from "@mui/material";
import React from "react";
import EmptyState from "@/app/components/empty-state";
import BlogCard from "./blog-card";

export interface BlogType {
  _id: string;
  title: string;
  shortDescription: string;
  author: string;
  content: string;
  status: "draft" | "published";
  cover: { url: string; fileName: string; imageId: string };
  createdAt: string;
  updatedAt: string;
}

function BlogPage({ blogs }: { blogs: BlogType[] }) {
  return (
    <div>
      {" "}
      <Grid container spacing={2}>
        {blogs.length > 0 &&
          blogs.map((blog, index) => (
            <Grid size={{ xs: 12, md: 6, lg: 6 }} key={index}>
              <BlogCard {...blog} />
            </Grid>
          ))}
      </Grid>
      {blogs.length === 0 && (
        <Stack justifyContent={"center"} alignItems={"center"}>
          <EmptyState
            title="No Blog Post"
            description="You have not published any blog post."
          />
        </Stack>
      )}
    </div>
  );
}

export default BlogPage;
