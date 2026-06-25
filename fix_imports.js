const fs = require('fs');
const glob = require('glob');

const replaceInFiles = (pattern, replacements) => {
    const files = glob.sync(pattern);
    files.forEach(file => {
        let content = fs.readFileSync(file, 'utf8');
        let updated = false;
        replacements.forEach(({ search, replace }) => {
            if (content.includes(search)) {
                content = content.split(search).join(replace);
                updated = true;
            }
        });
        if (updated) {
            fs.writeFileSync(file, content);
            console.log(`Updated ${file}`);
        }
    });
};

replaceInFiles('src/**/*.js*', [
    { search: '../CashAllocation/utils', replace: '../../utils/generalFunctions' },
    { search: '../../CashAllocation/utils', replace: '../../../utils/generalFunctions' },
    { search: '../bankTransactions/bankTranscationContainerStyles', replace: '../common/commonStyles' },
    { search: '../../bankTransactions/bankTranscationContainerStyles', replace: '../../common/commonStyles' },
    { search: '../../../Components/bankTransactions/bankTranscationContainerStyles', replace: '../../../Components/common/commonStyles' },
    { search: '../../../Components/CashAllocation/utils', replace: '../../../utils/generalFunctions' },
    { search: '../../redux/slice/bankStatmentTransactionsSlice', replace: '../../redux/slice/loginSlice' }, // just stubbing or removing later
    { search: '@material-ui/core/Table', replace: '@mui/material/Table' },
    { search: '@material-ui/core/TableBody', replace: '@mui/material/TableBody' },
    { search: '@material-ui/core/TableCell', replace: '@mui/material/TableCell' },
    { search: '@material-ui/core/TableContainer', replace: '@mui/material/TableContainer' },
    { search: '@material-ui/core/TableHead', replace: '@mui/material/TableHead' },
    { search: '@material-ui/core/TableRow', replace: '@mui/material/TableRow' },
    { search: '@material-ui/core/Paper', replace: '@mui/material/Paper' },
    { search: './Components/CashAllocation/constants', replace: './utils/constants' },
    { search: '../CashAllocation/constants', replace: '../../utils/constants' },
]);
