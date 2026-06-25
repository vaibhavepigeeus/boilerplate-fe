import { makeStyles } from '@mui/styles';

export const useStyles = makeStyles((theme) => ({
    pagination: {
        '& .MuiDataGrid-footerContainer': {
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
        },
    },
}));
