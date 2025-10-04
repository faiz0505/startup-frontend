"use client";

import React, { useState, useEffect, useCallback } from "react";
import { MapPin, CheckCircle } from "lucide-react";
import Select from "react-select";
import { Button } from "@/components/ui/button";

const PREDEFINED_LOCATIONS = [
  "New York",
  "London",
  "Paris",
  "Tokyo",
  "Sydney",
  "Dubai",
  "Mumbai",
  "Berlin",
  "Rio de Janeiro",
  "Toronto",
  "Seoul",
  "Mexico City",
  "Lagos",
  "Cairo",
  "Istanbul",
];

const LOCATION_STORAGE_KEY = "userLocation";

const LocationDialog = ({ onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);

  // Load from storage
  useEffect(() => {
    const saved = localStorage.getItem(LOCATION_STORAGE_KEY);
    if (!saved) {
      setIsOpen(true);
    } else {
      setSelectedLocation(JSON.parse(saved));
    }
  }, []);

  const saveLocation = useCallback(
    (locationObj) => {
      localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(locationObj));
      setSelectedLocation(locationObj);
      setIsOpen(false);
      if (onSelect) onSelect(locationObj);
    },
    [onSelect]
  );

  const options = PREDEFINED_LOCATIONS.map((city) => ({
    label: city,
    value: city,
  }));

  const handleManualSelect = (option) => {
    if (!option) return;
    const manualObj = {
      city: option.value,
      state: "",
      country: "",
      pincode: "",
      lat: null,
      lng: null,
    };
    saveLocation(manualObj);
  };

  if (!isOpen) {
    return selectedLocation ? (
      <div
        className="flex items-center space-x-1 text-sm text-gray-600 p-2 cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <MapPin className="h-4 w-4 text-primary" />
        <span>{selectedLocation.city}</span>
      </div>
    ) : null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6">
        <div className="text-center mb-6">
          <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Choose Your Location
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Location detection <span className="font-semibold">coming soon</span>.
            For now, please select your city.
          </p>
        </div>

        {/* Manual City Selection */}
        <Select
          options={options}
          onChange={handleManualSelect}
          placeholder="Search or select city..."
          className="text-black dark:text-white"
          isClearable
          isSearchable
        />

        {selectedLocation && (
          <p className="mt-4 text-center text-sm text-green-600 dark:text-green-400 flex items-center justify-center space-x-1">
            <CheckCircle className="h-4 w-4" />
            <span>
              Location set to: <strong>{selectedLocation.city}</strong>
            </span>
          </p>
        )}

        <div className="mt-6 flex justify-center">
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LocationDialog;
