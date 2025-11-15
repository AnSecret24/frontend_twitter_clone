import { Grid } from '@mui/material'
import HomeSection from 'Components/HomeSection/HomeSection'
import Navigation from 'Components/Navigation/Navigation'
import Profile from 'Components/Profile/Profile'
import RightPart from 'Components/RightPart/RightPart'
import TwitDetails from 'Components/TwitDetails/TwitDetails'
import React from 'react'
import { Route, Routes } from 'react-router-dom'

const HomePage = () => {
  return (
    <Grid container className='px-5 lg:px-36 justify-between relative'>
      <Grid size={{ lg: 2.5 }}>
        <Navigation />
      </Grid>

      <Grid size={{ xs: 12, lg: 6 }}>
        <Routes>
          <Route path='/' element={<HomeSection />}></Route>
          <Route path='/home' element={<HomeSection />}></Route>
          <Route path='/profile/:id' element={<Profile />}></Route>
          <Route path='/twit/:id' element={<TwitDetails />}></Route>
        </Routes>
        
      </Grid>

      <Grid size={{ lg: 3 }}>
        <RightPart />
      </Grid>

    </Grid>
  )
}
export default HomePage;