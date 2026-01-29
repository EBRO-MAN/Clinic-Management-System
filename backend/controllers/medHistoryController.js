// import MedHistory from '../models/med_historyModel.js';

// export const createEntry = async (req, res) => {
//     try {
//         const history = await MedHistory.create(req.body);
//         res.status(201).json({ status: 'success', data: { history } });
//     } catch (error) {
//         res.status(400).json({ message: error.message });
//     }
// };

import MedHistory from '../models/med_historyModel.js';

/**
 * FR-14: Record diagnosis and description
 * This function must match the name used in your route file
 */
export const createMedHistory = async (req, res) => {
    try {
        const history = await MedHistory.create(req.body);
        
        res.status(201).json({ 
            status: 'success', 
            data: { history } 
        });
    } catch (error) {
        res.status(400).json({ 
            status: 'fail',
            message: error.message 
        });
    }
};

/**
 * FR-8: View specific patient medical history
 */
export const getPatientHistory = async (req, res) => {
    try {
        const { patientId } = req.query; // Or req.params depending on your route
        const history = await MedHistory.findAll({ 
            where: { patient_id: patientId } 
        });

        res.status(200).json({
            status: 'success',
            results: history.length,
            data: { history }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};