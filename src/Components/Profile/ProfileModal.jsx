import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { useFormik } from 'formik';
import { Avatar, IconButton, TextField } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import "./ProfileModal.css"

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  border: 'none',
  boxShadow: 24,
  p: 4,
  outline:"none",
  borderRadius:4
};

export default function ProfileModal({open, handleClose}) {
  // const [open, setOpen] = React.useState(false);
  const [uploading,setUploading]=React.useState(false)
  // const handleOpen = () => setOpen(true);
  // const handleClose = () => setOpen(false);

  const handleSubmit=(values)=>{
    console.log("handle submit", values);
  }

  const formik=useFormik({
    initialValues:{
      fullName:"",
      website:"",
      location:"",
      bio:"",
      backgroundImage:"",
      image:""
    },
    onSubmit:handleSubmit
  });
  const handleImageChange=(event)=>{
    setUploading(true);
    const {name, files}=event.target
      if (!files || files.length === 0) {
    setUploading(false);
    return;
  }
    const file=event.target.files[0];
    formik.setFieldValue(name,file);
    setUploading(false);
  }
  return (
    <div>
      {/* <Button onClick={handleOpen}>Open modal</Button> */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <form onSubmit={formik.handleSubmit}>
            <div className='flex items-center justify-between'>
              <div className='flex items-center space-x-3'>
                <IconButton onClick={handleClose} aria-label='delete'>
                  <CloseIcon/>
                  
                </IconButton>
                <p className=''>Edit Profile</p>
              </div>
              <Button type="submit">Save</Button>
            </div>
            <div className='hideScrollBar overflow-y-scroll overflow-x-hidden h-[80vh]'>
              <React.Fragment>
                <div className='w-full'>
                  <div className='relative'>
                    <img 
                    className='w-full h-[12rem] object-cover object-center'
                    src="https://th.bing.com/th/id/OIP.y6RuZU_kYEhM1ZQg7LHDxgHaEo?w=316&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.3&pid=1.7&rm=3" alt="" />
                    <input
                    type='file'
                    className='absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer'
                    onChange={handleImageChange}
                    name='backgroundImage'
                    />
                  </div>
                </div>
                <div className='w-full transform -translate-y-20 ml-4 h-[6rem]'>
                    <div className='relative'>
                      <Avatar 
                      sx={{width:"10rem", height:"10rem", border:"4px solid white"}}
                      src='https://lh3.googleusercontent.com/a/ACg8ocJQEm47GtmomSu46XSJZnJht_dtXcC7jcfxZHzRLXd05PA=s96-c'/>
                      <input
                      className='absolute top-0 left-0 w-[10rem] h-full opacity-0 cursor-pointer'
                      onChange={handleImageChange}
                      name='image'
                      type='file'
                      />

                    </div>
                </div>
              </React.Fragment>
              <div className='space-y-3'>
                <TextField
                fullWidth
                id="fullName"
                name='fullName'
                label="Full Name"
                value={formik.values.fullName}
                onChange={formik.handleChange}
                error={formik.touched.fullName && Boolean(formik.errors.fullName)}
                helperText={formik.touched.fullName && formik.errors.fullName}
                />
                <TextField
                fullWidth
                multiline
                rows={4}
                id="bio"
                name='bio'
                label="Bio"
                value={formik.values.bio}
                onChange={formik.handleChange}
                error={formik.touched.bio && Boolean(formik.errors.bio)}
                helperText={formik.touched.bio && formik.errors.bio}
                />
                <TextField
                fullWidth
                id="website"
                name='website'
                label="Website"
                value={formik.values.website}
                onChange={formik.handleChange}
                error={formik.touched.website && Boolean(formik.errors.website)}
                helperText={formik.touched.website && formik.errors.website}
                />
                <TextField
                fullWidth
                id="location"
                name='location'
                label="Location"
                value={formik.values.location}
                onChange={formik.handleChange}
                error={formik.touched.location && Boolean(formik.errors.location)}
                helperText={formik.touched.location && formik.errors.location}
                />
                <div className='my-3'>
                  <p className='text-lg'>Birth date . Edit</p>
                  <p className='text-2xl'>October 10, 2000</p>
                </div>
                <p className='py-3 text-lg'>Edit Professional Profile</p>
              </div>
            </div>
          </form>
        </Box>
      </Modal>
    </div>
  );
}