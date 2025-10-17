const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const { connectToMongoDB } = require("./connection");
const {restrictToLoggedinUserOnly,checkAuth} = require("./middleware/auth")
const URL = require("./models/url");
const app = express();
const userRoute = require("./routes/user");


const staticRoute = require("./routes/staticRouter");

const urlRoute = require("./routes/url");

const Port = 4001;


connectToMongoDB("mongodb://localhost:27017/short-url")
    .then(() => console.log("mongoDB connected"))
    .catch(err => console.error(err));  

    app.set("view engine","ejs");
    app.set("views",path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use('/url',restrictToLoggedinUserOnly, urlRoute);
app.use("/user",userRoute);
app.use("/", checkAuth, staticRoute);




app.get('/:shortId', async (req, res) => {

    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate({
        shortId
    }, {
        $push: {
            visitHistory: { timestamp: Date.now() }
        }
    },
        { new: true } // return the updated document
    );


    if (!entry) return res.status(404).send("Short URL not found");

    res.redirect(entry.redirectURL)


});


app.listen(Port, () => console.log(`Server started at port ${Port}`));