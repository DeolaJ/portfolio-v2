/* eslint-disable no-underscore-dangle */
import React, { ReactElement } from 'react';
import Head from 'next/head';
import { GetStaticProps, GetStaticPaths } from 'next';
import renderToString from 'next-mdx-remote/render-to-string';
import { createClient } from 'contentful';

import Layout from '../../src/components/layout';
import NotePostPage from '../../src/components/posts/note-post';

import { NotePostProps } from '../../src/types';
import { getNextAndPrevious } from '../../src/utils';

import { loadNotes, noteSummary } from '../../src/utils/loadNotes';

function NotePost({ notePost, navigationPosts, postContent }: NotePostProps): ReactElement {
  const coverUrl = new URL(notePost.fields.imageLink, 'https://deolaj.com').href;
  return (
    <>
      <Head>
        <title>
          {notePost.fields.title}
          {' | Note'}
        </title>

        <meta
          name="keywords"
          content={`Adeola, Adeyemo, Joseph, Adeola Adeyemo, Adeola Adeyemo J., front end, frontend, developer, react, ui engineer, frontend engineer, lagos, nigeria, front end developer, developer, ${notePost.fields.tags.join(
            ', '
          )}, ${notePost.fields.title}`}
        />

        <meta name="twitter:image:src" content={coverUrl} />
        <meta name="twitter:title" content={notePost.fields.title} />
        <meta property="og:title" content={notePost.fields.title} />
        <meta name="twitter:description" content={notePost.fields.subtitle} />
        <meta name="description" content={notePost.fields.subtitle} />
        <link rel="canonical" href={`https://deolaj.com/notes/${notePost.fields.slug}`} />
        <meta property="og:type" content="article" />
        <meta property="og:description" content={notePost.fields.subtitle} />
        <meta name="twitter:site" content={notePost.fields.title} />
        <meta property="og:url" content={`https://deolaj.com/notes/${notePost.fields.slug}`} />
        <meta property="og:image" content={coverUrl} />
        <meta property="og:site_name" content={notePost.fields.title} />
      </Head>

      <Layout>
        <NotePostPage
          postContent={postContent}
          navigationPosts={navigationPosts}
          notePost={notePost}
        />
      </Layout>
    </>
  );
}

export const getStaticProps: GetStaticProps = async (context) => {
  const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID,
    accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
  });

  const notes = await loadNotes(client);
  const index = notes.findIndex((note) => note.fields.slug === context.params.slug);
  if (index < 0) return { notFound: true, revalidate: 30 };

  const postContent = await renderToString(notes[index].fields.body);
  const summaries = notes.map(noteSummary);
  const navigationPosts = getNextAndPrevious(summaries, index);

  return {
    props: {
      notePost: summaries[index],
      navigationPosts,
      postContent,
    },
    revalidate: 30,
  };
};

export const getStaticPaths: GetStaticPaths = async () => {
  const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID,
    accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
  });

  const notePosts = await loadNotes(client);
  const paths = notePosts.map(({ fields: { slug } }) => ({ params: { slug } }));

  return {
    paths,
    fallback: 'blocking',
  };
};

export default NotePost;
