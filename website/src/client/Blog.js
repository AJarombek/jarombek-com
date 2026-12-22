/* eslint-disable react/prop-types */
/**
 * Blog component
 * @author Andrew Jarombek
 * @since 4/8/2018 (Refactored 8/1/2018)
 */

import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import WebsiteTemplate from './WebsiteTemplate';
import BlogPost from './BlogPost';
import Loading from './Loading';
import TitleImage from './TitleImage';
import BlogDelegator from './BlogDelegator';

const Blog = () => {
  const { name: postName } = useParams();

  const [post, setPost] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (postName) {
      fetchPost(postName);
    }
  }, [postName]);

  /**
   * Fetch a single post and set it to the state
   * @param {string} name - the name of the post
   * @return {Promise<void>}
   */
  const fetchPost = async (name) => {
    setPost(await BlogDelegator.fetchPost(name));
  };

  return (
    <WebsiteTemplate>
      <div className="jarombek-background">
        <div className="jarombek-blog">
          {post ? (
            <div>
              <BlogPost key={post.name} {...post} />
            </div>
          ) : (
            <Loading className="jarombek-blog-none" />
          )}
          <Link className="jarombek-blog-footer" to="/blog">
            <TitleImage className="footer-icon" src="./assets/jarombek.png" title="BLOG" />
          </Link>
        </div>
      </div>
    </WebsiteTemplate>
  );
};

export default Blog;
