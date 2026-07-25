function indexGet(req, res) {
  res.render("index");
}

function indexPost(req, res) {
  console.log(req.body);

  res.redirect("/");
}

module.exports = {
  indexGet,
  indexPost,
};
