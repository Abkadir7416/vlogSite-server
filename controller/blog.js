import prisma from "../DB/db.config.js";

export const createBlog = async(req , res) => {
  try {
    const {title, content, user_id, comment_count} = req.body;
    const newBlog = await prisma.blog.create({
        data:{
          user_id: user_id,
            title: title,
            content: content,
            comment_count: comment_count
        }
      })
      res.status(200).send({success : true, message : "Blog created", data: newBlog})
  } catch (error) {
    console.error('Error fetching blogs:', error);
    res.status(500).json({ error: 'Failed to save blogs' });
  }
}  

export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await prisma.Blog.findMany();  // <- this line fetches all blogs
    res.status(200).json({success:true, blogs: blogs});
  } catch (err) {
    console.error('Error fetching blogs:', err);
    res.status(500).json({ error: 'Failed to fetch blogs' });
  }
};