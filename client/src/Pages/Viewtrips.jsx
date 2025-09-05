import { getTrip, updateTrip,deleteTrip } from "@/Api/ticketApi"; // make sure updateTrip exists
import { UserContext } from "@/Context/UserContext";
import React, { useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const ViewTrips = () => {
  const { userId } = useContext(UserContext);
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [tripData, setTripData] = useState(null);

  const fetchData = async () => {
    try {
      const response = await getTrip(userId);
      setTrips(response?.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleTripChange = (e) => {
    const { name, value } = e.target;
    setTripData({ ...tripData, [name]: value });
  };

  const handleLegChange = (index, e) => {
    const { name, value } = e.target;
    const updatedLegs = [...tripData.legs];
    updatedLegs[index][name] = value;
    setTripData({ ...tripData, legs: updatedLegs });
  };

  const addLeg = () => {
    setTripData({
      ...tripData,
      legs: [
        ...tripData.legs,
        { startLocation: "", endLocation: "", departureTime: "", arrivalTime: "", transportType: "", notes: "" },
      ],
    });
  };

  const removeLeg = (index) => {
    const updatedLegs = tripData.legs.filter((_, i) => i !== index);
    setTripData({ ...tripData, legs: updatedLegs });
  };

  const handleEditClick = () => {
    setTripData(selectedTrip); // prefill form
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      await updateTrip(selectedTrip._id, tripData); // send updated data
      setIsEditing(false);
      fetchData(); // refresh trips
      setSelectedTrip(tripData); // update selectedTrip with new data
    } catch (error) {
      console.log(error);
    }
  };


  const handleDelete = async(id)=>{
     try{
        await deleteTrip(id)
        fetchData()
     }catch(error){
        console.log(error)
     }
  }

  return (
    <div className="p-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {trips.map((trip) => (
        <Card key={trip._id} className="shadow-lg">
          <CardHeader>
            <CardTitle>{trip.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">{trip.description}</p>
            <p className="text-sm">
              {new Date(trip.startDate).toDateString()} →{" "}
              {new Date(trip.endDate).toDateString()}
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => {
                setSelectedTrip(trip);
                setIsOpen(true);
                setIsEditing(false);
              }}
            >
              Expand
            </Button>
             <Button
              variant="outline"
              size="sm"
              className="mt-3 bg-red-600 text-white"
              onClick={()=>handleDelete(trip._id)}
            >
              Delete
            </Button>
          </CardContent>
        </Card>
      ))}

      {/* Side Drawer */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="w-[400px] sm:w-[600px] overflow-y-auto">
          {selectedTrip && (
            <>
              <SheetHeader>
                <SheetTitle>
                  {isEditing ? "Edit Trip" : selectedTrip.title}
                </SheetTitle>
                <SheetDescription>
                  {isEditing ? "Update your trip details below" : selectedTrip.description}
                </SheetDescription>
              </SheetHeader>

              {isEditing ? (
                <div className="mt-4 space-y-3">
                  <div>
                    <Label>Title</Label>
                    <Input
                      name="title"
                      value={tripData.title}
                      onChange={handleTripChange}
                    />
                  </div>
                  <div>
                    <Label>Description</Label>
                    <Textarea
                      name="description"
                      value={tripData.description}
                      onChange={handleTripChange}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Start Date</Label>
                      <Input
                        type="date"
                        name="startDate"
                        value={tripData.startDate.slice(0, 10)}
                        onChange={handleTripChange}
                      />
                    </div>
                    <div>
                      <Label>End Date</Label>
                      <Input
                        type="date"
                        name="endDate"
                        value={tripData.endDate.slice(0, 10)}
                        onChange={handleTripChange}
                      />
                    </div>
                  </div>

                  <h3 className="font-semibold mt-4">Trip Legs</h3>
                  {tripData.legs.map((leg, idx) => (
                    <div key={idx} className="border rounded-md p-2 mb-2">
                      <Input
                        name="startLocation"
                        value={leg.startLocation}
                        placeholder="Start Location"
                        onChange={(e) => handleLegChange(idx, e)}
                        className="mb-1"
                      />
                      <Input
                        name="endLocation"
                        value={leg.endLocation}
                        placeholder="End Location"
                        onChange={(e) => handleLegChange(idx, e)}
                        className="mb-1"
                      />
                      <Input
                        type="datetime-local"
                        name="departureTime"
                        value={leg.departureTime.slice(0,16)}
                        onChange={(e) => handleLegChange(idx, e)}
                        className="mb-1"
                      />
                      <Input
                        type="datetime-local"
                        name="arrivalTime"
                        value={leg.arrivalTime.slice(0,16)}
                        onChange={(e) => handleLegChange(idx, e)}
                        className="mb-1"
                      />
                      <Input
                        name="transportType"
                        value={leg.transportType}
                        placeholder="Transport Type"
                        onChange={(e) => handleLegChange(idx, e)}
                        className="mb-1"
                      />
                      <Textarea
                        name="notes"
                        value={leg.notes}
                        placeholder="Notes"
                        onChange={(e) => handleLegChange(idx, e)}
                        className="mb-1"
                      />
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => removeLeg(idx)}
                      >
                        Remove Leg
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" onClick={addLeg}>
                    + Add Leg
                  </Button>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  <p>
                    <strong>Duration:</strong>{" "}
                    {new Date(selectedTrip.startDate).toDateString()} →{" "}
                    {new Date(selectedTrip.endDate).toDateString()}
                  </p>
                  <h3 className="font-semibold mt-4">Trip Legs:</h3>
                  <ul className="space-y-2">
                    {selectedTrip.legs.map((leg, idx) => (
                      <li
                        key={idx}
                        className="border rounded-md p-2 bg-gray-50 text-sm"
                      >
                        <p>
                          <strong>{leg.startLocation}</strong> →{" "}
                          <strong>{leg.endLocation}</strong>
                        </p>
                        <p>
                          Departure: {new Date(leg.departureTime).toLocaleString()}
                        </p>
                        <p>
                          Arrival: {new Date(leg.arrivalTime).toLocaleString()}
                        </p>
                        <p>Transport: {leg.transportType}</p>
                        {leg.notes && <p>Notes: {leg.notes}</p>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <SheetFooter className="mt-6 flex justify-between">
                {isEditing ? (
                  <Button onClick={handleSave}>Save Changes</Button>
                ) : (
                  <Button onClick={handleEditClick}>Edit Trip</Button>
                )}
                <Button variant="ghost" onClick={() => setIsOpen(false)}>
                  Close
                </Button>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default ViewTrips;

