import Location from '../models/Location.model.js';

// Get all locations
export const getAllLocations = async (req, res) => {
  try {
    const locations = await Location.find({ isActive: true });
    res.status(200).json(locations);
  } catch (error) {
    console.error('Error fetching locations:', error);
    res.status(500).json({ message: 'Failed to fetch locations' });
  }
};

// Get location by ID
export const getLocationById = async (req, res) => {
  try {
    const { id } = req.params;
    const location = await Location.findById(id);
    
    if (!location) {
      return res.status(404).json({ message: 'Location not found' });
    }
    
    res.status(200).json(location);
  } catch (error) {
    console.error('Error fetching location:', error);
    res.status(500).json({ message: 'Failed to fetch location' });
  }
};

// Create a new location
export const createLocation = async (req, res) => {
  try {
    const { name, address, phone, hours, coordinates } = req.body;
    
    const newLocation = new Location({
      name,
      address,
      phone,
      hours,
      coordinates
    });
    
    const savedLocation = await newLocation.save();
    res.status(201).json(savedLocation);
  } catch (error) {
    console.error('Error creating location:', error);
    res.status(500).json({ message: 'Failed to create location' });
  }
};

// Update a location
export const updateLocation = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, address, phone, hours, coordinates, isActive } = req.body;
    
    const updatedLocation = await Location.findByIdAndUpdate(
      id,
      { name, address, phone, hours, coordinates, isActive },
      { new: true, runValidators: true }
    );
    
    if (!updatedLocation) {
      return res.status(404).json({ message: 'Location not found' });
    }
    
    res.status(200).json(updatedLocation);
  } catch (error) {
    console.error('Error updating location:', error);
    res.status(500).json({ message: 'Failed to update location' });
  }
};

// Delete a location
export const deleteLocation = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedLocation = await Location.findByIdAndDelete(id);
    
    if (!deletedLocation) {
      return res.status(404).json({ message: 'Location not found' });
    }
    
    res.status(200).json({ message: 'Location deleted successfully' });
  } catch (error) {
    console.error('Error deleting location:', error);
    res.status(500).json({ message: 'Failed to delete location' });
  }
};