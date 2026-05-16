import React, { useState } from 'react';
import {
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Collapse,
  Box,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import PersonIcon from '@mui/icons-material/Person';
import { useNavigate } from 'react-router-dom';

// 📌 Updated Menu Data with Icons
// const menuData = [
//   // {
//   //   name: "Masters",
//   //   // icon: <BusinessIcon />,
//   //   submenu: [
//   //     { name: "Currency Master", icon: <AccountBalanceIcon />, permission: "AEDP" },
//   //     { name: "Country Master", icon: <PublicIcon />, permission: "AEDP" },
//   //     { name: "State Master", icon: <LanguageIcon />, permission: "AEDP" },
//   //     { name: "City Master", icon: <LocationCityIcon />, permission: "AEDP" },
//   //     { name: "Zone Master", icon: <CorporateFareIcon />, permission: "AEDP" },
//   //     { name: "Nationality Master", icon: <FlagIcon />, permission: "AEDP"},
//   //   ],
//   // },
//   // {
//   //   name: "Manage Company",
//   //   // icon: <CorporateFareIcon />,
//   //   submenu: [
//   //     { name: "Product Licensed To", icon: <BusinessIcon />, permission: "AEDP"},
//   //     { name: "Company Master", icon: <CorporateFareIcon />, permission: "AEDP"},
//   //     { name: "Branch Master", icon: <AccountTreeIcon />, permission: "AEDP"},
//   //     { name: "Site Master", icon: <LocationCityIcon />, permission: "AEDP"},

//   //   ],
//   // },
//   {
//     name: "Manage User",
//     icon: <PersonIcon />,
//     submenu: [
//       { name: "User Master", icon: <PersonIcon />, route: '/utilities/user-master', permission: "AEDP"},
//       { name: "User Permission", icon: <VpnKeyIcon />, route: '/utilities/user-permission', permission: "AEDP"},
//       { name: "Copy User Permission", icon: <VpnKeyIcon />, permission: "AEDP"},
//       { name: "Change Password", icon: <VpnKeyIcon />, permission: "AEDP"},
//     ],
//   },
//   // {
//   //   name: "General Reports",
//   //   icon: <AssignmentIcon />,
//   //   submenu: [{ name: "User Permission Register", icon: <AssignmentIcon />, permission: "AEDP" }],
//   // },
//   // {
//   //   name: "Configurations",
//   //   icon: <SettingsIcon />,
//   //   submenu: [
//   //     { name: "Overhead Master", icon: <SettingsIcon />, permission: "AEDP"},
//   //     { name: "Overhead Configuration", icon: <SettingsIcon />, permission: "AEDP"},
//   //     { name: "Overhead Line Configuration", icon: <SettingsIcon />, permission: "AEDP"},
//   //     { name: "GST Structure", icon: <GavelIcon />, permission: "AEDP"},
//   //     { name: "GUI Template Master", icon: <MenuBookIcon />, permission: "AEDP"},
//   //     { name: "GUI Configuration", icon: <CodeIcon />, permission: "AEDP"},
//   //     { name: "Walk Through Master", icon: <NoteAddIcon />, permission: "AEDP"},
//   //   ],
//   // },
//   // {
//   //   name: "Tools",
//   //   icon: <StorageIcon />,
//   //   submenu: [
//   //     { name: "Manage Voucher Type", icon: <ReceiptIcon />, permission: "AEDP"},
//   //     { name: "DocId Master", icon: <StorageIcon />, permission: "AEDP"},
//   //     { name: "Number System", icon: <CodeIcon />, permission: "AEDP"},
//   //     { name: "File Type Master", icon: <CodeIcon />, permission: "AEDP"},
//   //     { name: "Modify Reason Master", icon: <SettingsIcon />, permission: "AEDP"},
//   //     { name: "Menu Codification Master", icon: <MenuBookIcon />, permission: "AEDP"},
//   //     { name: "OSR Export", icon: <BackupIcon />, permission: "AEDP"},
//   //     { name: "OSR Import", icon: <BackupIcon />, permission: "AEDP"},
//   //     { name: "Data Backup", icon: <BackupIcon />, permission: "AEDP"},
//   //   ],
//   // },
// ];

const userMenu = [
  {
    mnuName: 'Transactions',
    mnuText: 'transactions',
    saveDate: '',
    viewDate: '',
    deleteDate: '',
    permission: '',
    toolTip: '',
    allowValueUpto: '',
    controlPermission: [{ isNatureEditable: false }],
    icon: <PersonIcon />,
    userMenuList: [
      {
        mnuName: 'Visitor Gate Pass',
        route: '/gate/visitorgatepass',
        permission: 'AEDP',
      },
    ],
  },
];

const DashboardMenu = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const navigate = useNavigate();
  // 🔄 Toggle submenu while closing others
  const handleMenuClick = (menuName) => {
    setOpenMenu((prev) => (prev === menuName ? null : menuName));
  };

  return (
    <List>
      {userMenu.map((menuItem, index) => (
        <Box key={index}>
          <ListItem button onClick={() => handleMenuClick(menuItem.mnuName)}>
            <ListItemIcon>{menuItem.icon}</ListItemIcon>
            <ListItemText primary={menuItem.mnuName} />
            {menuItem.userMenuList.length > 0 &&
              (openMenu === menuItem.mnuName ? (
                <ExpandLessIcon />
              ) : (
                <ExpandMoreIcon />
              ))}
          </ListItem>

          {/* 🔻 Render userMenuList dynamically */}
          {menuItem.userMenuList.length > 0 && (
            <Collapse
              in={openMenu === menuItem.mnuName}
              timeout="auto"
              unmountOnExit
            >
              <List component="div" disablePadding>
                {menuItem.userMenuList.map((subItem, subIndex) => (
                  <ListItem
                    button
                    key={subIndex}
                    sx={{ pl: 4 }}
                    onClick={() => {
                      navigate(subItem.route, {
                        state: { permission: subItem.permission },
                      });
                    }}
                  >
                    {/* <ListItemIcon>{subItem.icon}</ListItemIcon> */}
                    <ListItemText primary={subItem.mnuName} />
                  </ListItem>
                ))}
              </List>
            </Collapse>
          )}
        </Box>
      ))}
    </List>
  );
};

export default DashboardMenu;
