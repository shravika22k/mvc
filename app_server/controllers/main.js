/* GET homepage */
const index = (req, res)=>{

res.render('index', { title: 'Shravika' });
};

module.exports={
  index
};