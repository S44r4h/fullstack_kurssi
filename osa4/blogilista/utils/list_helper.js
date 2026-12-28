const _ = require("lodash");

const dummy = (blogs) => {
  return 1;
};

/* Funktio palauttaa blogien yhteenlaskettujen tykkäysten eli likejen määrän. */
const totalLikes = (blogs) => {
  const reducer = (sum, item) => {
    return sum + item.likes;
  };
  return blogs.length === 0 ? 0 : blogs.reduce(reducer, 0);
};

/* palauttaa blogin, jolla on eniten tykkäyksiä. Jos suosikkeja on monta, riittää että funktio palauttaa niistä jonkun. */
/* https://stackoverflow.com/questions/4020796/finding-the-max-value-of-a-property-in-an-array-of-objects */
const favoriteBlog = (blogs) => {
  const max =
    blogs.length === 0
      ? 0
      : blogs.reduce((prev, current) =>
          prev && prev.likes > current.likes ? prev : current,
        );
  return max;
};

/* 4.6 */

const mostBlogs = (blogs) => {
  const filtered_all = _.countBy(blogs, "author"); // tästä tulee array
  const [author, blogs_count] = _.maxBy(Object.entries(filtered_all));
  const writermostblogs_obj = { author, blogs_count };
  return writermostblogs_obj;
};

const mostLikes = (blogs) => {
  const filtered_all = _.groupBy(blogs, "author"); // tästä tulee object
  let filter_likes = [];
  Object.entries(filtered_all).forEach(([author]) => {
    //filter_likes[author] = _.sumBy(filtered_all[author], "likes");
    filter_likes.push({
      author: author,
      likes: _.sumBy(filtered_all[author], "likes"),
    });
  }); /* tästä pitäisi saada array eikä obj? ja et author: kjdfk ja likes: 10 */
  console.log(filter_likes);
  let mostLikes = _.maxBy(filter_likes, "likes");
  console.log(`TASSA VAST: ${mostLikes.author} ja ${mostLikes.likes}`);
  return mostLikes;
};

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes,
};
