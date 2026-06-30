import React from 'react'
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Settings from '@mui/icons-material/Settings';
import Logout from '@mui/icons-material/Logout';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { BiUser } from "react-icons/bi";
import BackDrop from '../BackDrop';
import { logOutUser } from '../../store/reducers/actions';

export const UserMenu = () => {
 const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const { user } = useSelector((state) => state.auth);
  const dispatch =useDispatch();
  const navigate =useNavigate();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const logOutHandler = () => {
     dispatch(logOutUser(navigate));     
}; 
  return (
    // <React.Fragment>
    <div>
      <Box sx={{ display: 'flex', alignItems: 'center', textAlign: 'center' }}>
        {/* <Typography sx={{ minWidth: 100 }}>Contact</Typography>
        <Typography sx={{ minWidth: 100 }}>Profile</Typography> */}
        <Tooltip title="Account settings">
          <IconButton
            onClick={handleClick}
            size="small"
            sx={{ ml: 2 }}
            aria-controls={open ? 'account-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open}
          >
            {/* <Avatar sx={{ width: 32, height: 32 }}
            alt='Menu' src='' ></Avatar> */}
            <Avatar
                sx={{
                  width: 38,
                  height: 38,
                  bgcolor: "#f59e0b",
                  color: "#fff",
                  fontWeight: "bold",
                }}
              >
                {user?.username?.charAt(0)?.toUpperCase() || "U"}
              </Avatar>
          </IconButton>
        </Tooltip>
      </Box>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
              mt: 1.5,
              '& .MuiAvatar-root': {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {/* <MenuItem onClick={handleClose}>
          <Avatar /> Profile
        </MenuItem> */}
        <Box sx={{ px: 2, py: 1 }}>
            <Typography fontWeight="bold">
              {user?.username}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Premium Member
            </Typography>
          </Box>

          <Divider />
        <MenuItem onClick={handleClose}>
          <Avatar /> My account
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleClose}>
          <ListItemIcon>
            <PersonAdd fontSize="small" />
          </ListItemIcon> 
          Add another account
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <ListItemIcon>
            <Settings fontSize="small" />
          </ListItemIcon>
          Settings
        </MenuItem>
        <Link to="/profile" className="no-underline text-black">
  <MenuItem onClick={handleClose}>
    <ListItemIcon>
      <BiUser size={18} />
      <span className='gap-2 font-bold text-[16px] mt-1'>
        {user?.username}
      </span>
    </ListItemIcon>

  </MenuItem>
</Link>

<Link to="/profile/orders" className="no-underline text-black"
>
  <MenuItem>
     <ListItemIcon>
      📦
    </ListItemIcon>
    My Orders
  </MenuItem>
</Link>

<MenuItem onClick={logOutHandler}>
  <ListItemIcon>
    <Logout fontSize="small" />
  </ListItemIcon>
  Logout
</MenuItem>
      </Menu>
      {open && <BackDrop />}
    {/* </React.Fragment> */}
    </div>
  );
}