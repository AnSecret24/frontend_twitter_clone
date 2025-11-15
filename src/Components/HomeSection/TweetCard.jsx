import React, { useState } from 'react'
import RepeatIcon from '@mui/icons-material/Repeat';
import { Avatar, Button, Menu, MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import BarChartIcon from '@mui/icons-material/BarChart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { FavoriteOutlined } from '@mui/icons-material';
import ReplyModal from './ReplyModal';

const TweetCard = () => {
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = React.useState(null); // ✅ JS thuần
    const open = Boolean(anchorEl);
    const [openReplyModal, setOpenReplyModal]=useState(false);
        const handleOpenReplyModel = () => setOpenReplyModal(true);
        const handleCloseReplyModal = () => setOpenReplyModal(false);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => setAnchorEl(null);
    const handleDeleteTweet = () => {
        console.log("delete tweet")
        handleClose();

    }

    // const handleOpenReplyModel=()=>{
    //     console.log("open model")
    // }

    const handleCreatRetweet=()=>{
        console.log("handle create retweet")
    }

    const handleLiketweet=()=>{
        console.log("handle like tweet");
    }
    return (
        <React.Fragment>
            {/* <div className='flex items-center font-semibold text-gray-700 py-2'>
            <RepeatIcon/>
            <p>You Retweet</p>
        </div> */}
            <div className='flex space-x-5'>
                <Avatar
                    onClick={() => navigate(`/profile/${6}`)}
                    className='cursor-pointer'
                    alt='username'
                    src='https://lh3.googleusercontent.com/a/ACg8ocJQEm47GtmomSu46XSJZnJht_dtXcC7jcfxZHzRLXd05PA=s96-c'
                />
                <div className='w-full'>
                    <div className='flex justify-between items-center'>
                        <div className='flex cursor-pointer items-center space-x-2'>
                            <span className='font-semibold'>Code With Me</span>
                            <span className='text-gray-600'>@codewithme . 2m</span>
                            <img 
                            className="ml-2 w-5 h-5" 
                            height='30' 
                            width="30" 
                            src="https://th.bing.com/th/id/OIP.16IVQTC5TxY2k7d_NAt0XAHaHa?w=196&h=196&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
                            alt="" />
                        </div>
                        <div>
                            <Button
                                id="basic-button"
                                aria-controls={open ? 'basic-menu' : undefined}
                                aria-haspopup="true"
                                aria-expanded={open ? 'true' : undefined}
                                onClick={handleClick}
                            >
                                <MoreHorizIcon />
                            </Button>

                            <Menu
                                id="basic-menu"
                                anchorEl={anchorEl}
                                open={open}
                                onClose={handleClose}
                                slotProps={{ list: { 'aria-labelledby': 'basic-button' } }}
                            >
                                <MenuItem onClick={handleDeleteTweet}>Delete</MenuItem>
                                <MenuItem onClick={handleDeleteTweet}>Edit</MenuItem>
                            </Menu>
                        </div>
                    </div>
                    <div className='mt-2'>
                        <div onClick={()=>navigate(`/twit/${3}`)} className='cursor-pointer'>
                            <p className='mb-2 p-0'>twitter clone - full stack project with spring boot and react</p>
                            <img className='w-[28rem] border border-gray-400 p-5 rounded-md' 
                            src="https://lh3.googleusercontent.com/a/ACg8ocJQEm47GtmomSu46XSJZnJht_dtXcC7jcfxZHzRLXd05PA=s96-c" alt="" />
                        </div>
                        <div className='py-5 flex flex-wrap justify-between items-center'>
                            <div className='space-x-3 flex items-center text-gray-600'>
                                <ChatBubbleOutlineIcon className='cursor-pointer' onClick={handleOpenReplyModel}/>
                                <p>43</p>
                            </div>
                            <div className={`${true? "text-pink-600":"text-gray-600"} space-x-3 flex items-center`}>
                                <RepeatIcon 
                                onClick={handleCreatRetweet}
                                className='cursor-pointer'/>
                                <p>54</p>
                            </div>
                            <div className={`${true? "text-pink-600":"text-gray-600"} space-x-3 flex items-center`}>
                                {true? <FavoriteIcon 
                                onClick={handleCreatRetweet}
                                className='cursor-pointer'/>:<FavoriteOutlined 
                                onClick={handleLiketweet}
                                className='cursor-pointer'/>}
                                <p>54</p>
                            </div>
                            <div className='space-x-3 flex items-center text-gray-600'>
                                <BarChartIcon className='cursor-pointer' onClick={handleOpenReplyModel}/>
                                <p>430</p>
                            </div>
                            <div className='space-x-3 flex items-center text-gray-600'>
                                <FileUploadIcon className='cursor-pointer' onClick={handleOpenReplyModel}/>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <section>
                <ReplyModal open={openReplyModal} handleClose={handleCloseReplyModal}/>
            </section>
        </React.Fragment>
    )
}

export default TweetCard