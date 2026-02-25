
// import * as React from 'react';
// import { styled, useTheme } from '@mui/material/styles';
// import { Outlet, useNavigate, useLocation } from 'react-router-dom';
// import Box from '@mui/material/Box';
// import MuiDrawer from '@mui/material/Drawer';
// import MuiAppBar from '@mui/material/AppBar';
// import Toolbar from '@mui/material/Toolbar';
// import List from '@mui/material/List';
// import CssBaseline from '@mui/material/CssBaseline';
// import Typography from '@mui/material/Typography';
// import Divider from '@mui/material/Divider';
// import IconButton from '@mui/material/IconButton';
// import MenuIcon from '@mui/icons-material/Menu';
// import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
// import ChevronRightIcon from '@mui/icons-material/ChevronRight';
// import ListItem from '@mui/material/ListItem';
// import ListItemButton from '@mui/material/ListItemButton';
// import ListItemIcon from '@mui/material/ListItemIcon';
// import ListItemText from '@mui/material/ListItemText';

// // New Icons for Sidebar
// import PersonIcon from '@mui/icons-material/Person'; // Profile
// import AttachMoneyIcon from '@mui/icons-material/AttachMoney'; // Funding
// import ArticleIcon from '@mui/icons-material/Article'; // Publication
// import ScienceIcon from '@mui/icons-material/Science'; // Equipment
// import CalendarTodayIcon from '@mui/icons-material/CalendarToday'; // Lab Booking
// import SchoolIcon from '@mui/icons-material/School'; // Research
// import GroupIcon from '@mui/icons-material/Group'; // Collaboration

// // Header Icons
// import AccountCircleIcon from '@mui/icons-material/AccountCircle'; // Profile Icon
// import LogoutIcon from '@mui/icons-material/Logout'; // Logout Icon

// const drawerWidth = 240;

// // Color configurations
// const SIDEBAR_HEADER_COLOR = '#1a3d35'; // rgb(26, 61, 53)
// const BACKGROUND_COLOR = '#f7fff7'; // rgb(247, 255, 247)

// const openedMixin = (theme) => ({
//   width: drawerWidth,
//   transition: theme.transitions.create('width', {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.enteringScreen,
//   }),
//   overflowX: 'hidden',
//   backgroundColor: SIDEBAR_HEADER_COLOR,
// });

// const closedMixin = (theme) => ({
//   transition: theme.transitions.create('width', {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.leavingScreen,
//   }),
//   overflowX: 'hidden',
//   width: `calc(${theme.spacing(7)} + 1px)`,
//   backgroundColor: SIDEBAR_HEADER_COLOR,
//   [theme.breakpoints.up('sm')]: {
//     width: `calc(${theme.spacing(8)} + 1px)`,
//   },
// });

// const DrawerHeader = styled('div')(({ theme }) => ({
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'flex-end',
//   padding: theme.spacing(0, 1),
//   backgroundColor: SIDEBAR_HEADER_COLOR,
//   color: '#ffffff',
//   ...theme.mixins.toolbar,
// }));

// const AppBar = styled(MuiAppBar, {
//   shouldForwardProp: (prop) => prop !== 'open',
// })(({ theme }) => ({
//   zIndex: theme.zIndex.drawer + 1,
//   backgroundColor: SIDEBAR_HEADER_COLOR,
//   color: '#ffffff',
//   transition: theme.transitions.create(['width', 'margin'], {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.leavingScreen,
//   }),
//   variants: [
//     {
//       props: ({ open }) => open,
//       style: {
//         marginLeft: drawerWidth,
//         width: `calc(100% - ${drawerWidth}px)`,
//         transition: theme.transitions.create(['width', 'margin'], {
//           easing: theme.transitions.easing.sharp,
//           duration: theme.transitions.duration.enteringScreen,
//         }),
//       },
//     },
//   ],
// }));

// const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
//   ({ theme }) => ({
//     width: drawerWidth,
//     flexShrink: 0,
//     whiteSpace: 'nowrap',
//     boxSizing: 'border-box',
//     variants: [
//       {
//         props: ({ open }) => open,
//         style: {
//           ...openedMixin(theme),
//           '& .MuiDrawer-paper': {
//             ...openedMixin(theme),
//             backgroundColor: SIDEBAR_HEADER_COLOR,
//             color: '#ffffff',
//           },
//         },
//       },
//       {
//         props: ({ open }) => !open,
//         style: {
//           ...closedMixin(theme),
//           '& .MuiDrawer-paper': {
//             ...closedMixin(theme),
//             backgroundColor: SIDEBAR_HEADER_COLOR,
//             color: '#ffffff',
//           },
//         },
//       },
//     ],
//   }),
// );

// // Sidebar menu items with icons and routes
// const sidebarItems = [
//   { text: 'Profile', icon: <PersonIcon />, path: '/profile' },
//   { text: 'Funding', icon: <AttachMoneyIcon />, path: '/funding' },
//   { text: 'Publication', icon: <ArticleIcon />, path: '/publication' },
//   { text: 'Equipment', icon: <ScienceIcon />, path: '/equipment' },
//   { text: 'Lab Booking', icon: <CalendarTodayIcon />, path: '/labbooking' },
//   { text: 'Research', icon: <SchoolIcon />, path: '/research' },
//   { text: 'Collaboration', icon: <GroupIcon />, path: '/collaboration' },
// ];

// export default function MiniDrawer() {
//   const theme = useTheme();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [open, setOpen] = React.useState(false);

//   // Get current page title from route
//   const getPageTitle = () => {
//     // Always return "Lab Dashboard" regardless of route
//     return 'Lab Dashboard';
//   };

//   const handleDrawerOpen = () => {
//     setOpen(true);
//   };

//   const handleDrawerClose = () => {
//     setOpen(false);
//   };

//   // Handle sidebar item click with routing
//   const handleSidebarItemClick = (path) => {
//     navigate(path);
//   };

//   // Handle logout function
//   const handleLogout = () => {
//     alert('Logging out...');
//     // Add your logout logic here
//   };

//   // Handle profile click
//   const handleProfileClick = () => {
//     navigate('/profile');
//   };

//   // Check if current route matches sidebar item
//   const isActiveRoute = (itemPath) => {
//     if (location.pathname === '/' && itemPath === '/profile') {
//       return true;
//     }
//     return location.pathname === itemPath;
//   };

//   return (
//     <Box sx={{ 
//       display: 'flex',
//       backgroundColor: BACKGROUND_COLOR,
//       minHeight: '100vh' 
//     }}>
//       <CssBaseline />
//       <AppBar position="fixed" open={open}>
//         <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
//           <Box sx={{ display: 'flex', alignItems: 'center' }}>
//             <IconButton
//               color="inherit"
//               aria-label="open drawer"
//               onClick={handleDrawerOpen}
//               edge="start"
//               sx={[
//                 {
//                   marginRight: 5,
//                   color: '#ffffff',
//                 },
//                 open && { display: 'none' },
//               ]}
//             >
//               <MenuIcon />
//             </IconButton>
//             <Typography variant="h6" noWrap component="div" sx={{ color: '#ffffff' }}>
//               {/* Always show "Lab Dashboard" */}
//               Lab Dashboard
//             </Typography>
//           </Box>
          
//           {/* Right side icons in header */}
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//             <IconButton
//               color="inherit"
//               aria-label="profile"
//               onClick={handleProfileClick}
//               sx={{ color: '#ffffff' }}
//             >
//               <AccountCircleIcon />
//             </IconButton>
//             <IconButton
//               color="inherit"
//               aria-label="logout"
//               onClick={handleLogout}
//               sx={{ color: '#ffffff' }}
//             >
//               <LogoutIcon />
//             </IconButton>
//           </Box>
//         </Toolbar>
//       </AppBar>
//       <Drawer variant="permanent" open={open}>
//         <DrawerHeader>
//           <IconButton onClick={handleDrawerClose} sx={{ color: '#ffffff' }}>
//             {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
//           </IconButton>
//         </DrawerHeader>
//         <Divider sx={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
//         <List>
//           {sidebarItems.map((item) => (
//             <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
//               <ListItemButton
//                 onClick={() => handleSidebarItemClick(item.path)}
//                 sx={[
//                   {
//                     minHeight: 48,
//                     px: 2.5,
//                     color: '#ffffff',
//                     backgroundColor: isActiveRoute(item.path) ? 
//                       'rgba(255, 255, 255, 0.2)' : 'transparent',
//                     '&:hover': {
//                       backgroundColor: 'rgba(255, 255, 255, 0.1)',
//                     },
//                   },
//                   open
//                     ? {
//                         justifyContent: 'initial',
//                       }
//                     : {
//                         justifyContent: 'center',
//                       },
//                 ]}
//               >
//                 <ListItemIcon
//                   sx={[
//                     {
//                       minWidth: 0,
//                       justifyContent: 'center',
//                       color: '#ffffff',
//                     },
//                     open
//                       ? {
//                           mr: 3,
//                         }
//                       : {
//                           mr: 'auto',
//                         },
//                   ]}
//                 >
//                   {item.icon}
//                 </ListItemIcon>
//                 <ListItemText
//                   primary={item.text}
//                   primaryTypographyProps={{
//                     sx: { 
//                       color: '#ffffff',
//                       fontWeight: isActiveRoute(item.path) ? 'bold' : 'normal'
//                     }
//                   }}
//                   sx={[
//                     open
//                       ? {
//                           opacity: 1,
//                         }
//                       : {
//                           opacity: 0,
//                         },
//                   ]}
//                 />
//               </ListItemButton>
//             </ListItem>
//           ))}
//         </List>
//       </Drawer>
//       <Box 
//         component="main" 
//         sx={{ 
//           flexGrow: 1, 
//           p: 3,
//           backgroundColor: BACKGROUND_COLOR,
//           marginTop: '64px',
//         }}
//       >
//         {/* This will render the nested route components */}
//         <Outlet />
//       </Box>
//     </Box>
//   );
// }


import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

// New Icons for Sidebar
import DashboardIcon from '@mui/icons-material/Dashboard'; // Dashboard - ADDED
import PersonIcon from '@mui/icons-material/Person'; // Profile

import ScienceIcon from '@mui/icons-material/Science'; // Equipment
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'; // Lab Booking
import GroupIcon from '@mui/icons-material/Group'; // Collaboration

// Header Icons
import AccountCircleIcon from '@mui/icons-material/AccountCircle'; // Profile Icon
import LogoutIcon from '@mui/icons-material/Logout'; // Logout Icon

const drawerWidth = 240;

// Color configurations
const SIDEBAR_HEADER_COLOR = '#1a3d35'; // rgb(26, 61, 53)
const BACKGROUND_COLOR = '#f7fff7'; // rgb(247, 255, 247)

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
  backgroundColor: SIDEBAR_HEADER_COLOR,
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  backgroundColor: SIDEBAR_HEADER_COLOR,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  backgroundColor: SIDEBAR_HEADER_COLOR,
  color: '#ffffff',
  ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: SIDEBAR_HEADER_COLOR,
  color: '#ffffff',
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    variants: [
      {
        props: ({ open }) => open,
        style: {
          ...openedMixin(theme),
          '& .MuiDrawer-paper': {
            ...openedMixin(theme),
            backgroundColor: SIDEBAR_HEADER_COLOR,
            color: '#ffffff',
          },
        },
      },
      {
        props: ({ open }) => !open,
        style: {
          ...closedMixin(theme),
          '& .MuiDrawer-paper': {
            ...closedMixin(theme),
            backgroundColor: SIDEBAR_HEADER_COLOR,
            color: '#ffffff',
          },
        },
      },
    ],
  }),
);

// Sidebar menu items with icons and routes
const sidebarItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' }, // ADDED
  { text: 'Profile', icon: <PersonIcon />, path: '/profile' },

  { text: 'Equipment', icon: <ScienceIcon />, path: '/equipment' },
  { text: 'Lab Booking', icon: <CalendarTodayIcon />, path: '/labbooking' },
  { text: 'Collaboration', icon: <GroupIcon />, path: '/collaboration' },
  // Research removed
];

export default function MiniDrawer() {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = React.useState(false);

  // Get current page title from route
  const getPageTitle = () => {
    // Always return "Lab Dashboard" regardless of route
    return 'Lab Dashboard';
  };

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  // Handle sidebar item click with routing
  const handleSidebarItemClick = (path) => {
    navigate(path);
  };

  // Handle logout function
  const handleLogout = () => {
    alert('Logging out...');
    // Add your logout logic here
  };

  // Handle profile click
  const handleProfileClick = () => {
    navigate('/profile');
  };

  // Check if current route matches sidebar item
  const isActiveRoute = (itemPath) => {
    // Default to dashboard if on root
    if (location.pathname === '/' && itemPath === '/dashboard') {
      return true;
    }
    return location.pathname === itemPath;
  };

  return (
    <Box sx={{ 
      display: 'flex',
      backgroundColor: BACKGROUND_COLOR,
      minHeight: '100vh' 
    }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              onClick={handleDrawerOpen}
              edge="start"
              sx={[
                {
                  marginRight: 5,
                  color: '#ffffff',
                },
                open && { display: 'none' },
              ]}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div" sx={{ color: '#ffffff' }}>
              {/* Always show "Lab Dashboard" */}
              Lab Dashboard
            </Typography>
          </Box>
          
          {/* Right side icons in header */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              color="inherit"
              aria-label="profile"
              onClick={handleProfileClick}
              sx={{ color: '#ffffff' }}
            >
              <AccountCircleIcon />
            </IconButton>
            <IconButton
              color="inherit"
              aria-label="logout"
              onClick={handleLogout}
              sx={{ color: '#ffffff' }}
            >
              <LogoutIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      <Drawer variant="permanent" open={open}>
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose} sx={{ color: '#ffffff' }}>
            {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </IconButton>
        </DrawerHeader>
        <Divider sx={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
        <List>
          {sidebarItems.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
              <ListItemButton
                onClick={() => handleSidebarItemClick(item.path)}
                sx={[
                  {
                    minHeight: 48,
                    px: 2.5,
                    color: '#ffffff',
                    backgroundColor: isActiveRoute(item.path) ? 
                      'rgba(255, 255, 255, 0.2)' : 'transparent',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  },
                  open
                    ? {
                        justifyContent: 'initial',
                      }
                    : {
                        justifyContent: 'center',
                      },
                ]}
              >
                <ListItemIcon
                  sx={[
                    {
                      minWidth: 0,
                      justifyContent: 'center',
                      color: '#ffffff',
                    },
                    open
                      ? {
                          mr: 3,
                        }
                      : {
                          mr: 'auto',
                        },
                  ]}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    sx: { 
                      color: '#ffffff',
                      fontWeight: isActiveRoute(item.path) ? 'bold' : 'normal'
                    }
                  }}
                  sx={[
                    open
                      ? {
                          opacity: 1,
                        }
                      : {
                          opacity: 0,
                        },
                  ]}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          p: 3,
          backgroundColor: BACKGROUND_COLOR,
          marginTop: '64px',
        }}
      >
        {/* This will render the nested route components */}
        <Outlet />
      </Box>
    </Box>
  );
}