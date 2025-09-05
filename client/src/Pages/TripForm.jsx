import React, { useContext, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { postTrip } from "@/Api/ticketApi";
import { UserContext } from "@/Context/UserContext";

const TripForm = () => {
  const { userId } = useContext(UserContext);

  const [trip, setTrip] = useState({
    userId: userId,   
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    legs: [
      {
        startLocation: "",
        endLocation: "",
        departureTime: "",
        arrivalTime: "",
        transportType: "",
        notes: "",
      },
    ],
  });

  // handle input change for trip-level fields
  const handleTripChange = (e) => {
    const { name, value } = e.target;
    setTrip({ ...trip, [name]: value });
  };

  // handle input change for legs
  const handleLegChange = (index, e) => {
    const { name, value } = e.target;
    const updatedLegs = [...trip.legs];
    updatedLegs[index][name] = value;
    setTrip({ ...trip, legs: updatedLegs });
  };

  // add new leg
  const addLeg = () => {
    setTrip({
      ...trip,
      legs: [
        ...trip.legs,
        {
          startLocation: "",
          endLocation: "",
          departureTime: "",
          arrivalTime: "",
          transportType: "",
          notes: "",
        },
      ],
    });
  };

  // remove a leg
  const removeLeg = (index) => {
    const updatedLegs = trip.legs.filter((_, i) => i !== index);
    setTrip({ ...trip, legs: updatedLegs });
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Trip submitted:", trip);
    try {
      await postTrip(trip);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Card className="shadow-lg rounded-2xl">
        <CardContent>
          <h2 className="text-2xl font-bold mb-4">Create a Trip</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Trip Info */}
            <div>
              <Label>Trip Title</Label>
              <Input
                name="title"
                value={trip.title}
                onChange={handleTripChange}
                placeholder="Summer Vacation"
              />
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                name="description"
                value={trip.description}
                onChange={handleTripChange}
                placeholder="Notes about this trip..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Start Date</Label>
                <Input
                  type="date"
                  name="startDate"
                  value={trip.startDate}
                  onChange={handleTripChange}
                />
              </div>
              <div>
                <Label>End Date</Label>
                <Input
                  type="date"
                  name="endDate"
                  value={trip.endDate}
                  onChange={handleTripChange}
                />
              </div>
            </div>

            {/* Trip Legs */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Trip Legs</h3>
              {trip.legs.map((leg, index) => (
                <Card key={index} className="p-4 border rounded-lg shadow-sm">
                  <div className="grid grid-cols-2 gap-4 mb-2">
                    <div>
                      <Label>Start Location</Label>
                      <Input
                        name="startLocation"
                        value={leg.startLocation}
                        onChange={(e) => handleLegChange(index, e)}
                        placeholder="Dhaka"
                      />
                    </div>
                    <div>
                      <Label>End Location</Label>
                      <Input
                        name="endLocation"
                        value={leg.endLocation}
                        onChange={(e) => handleLegChange(index, e)}
                        placeholder="Chittagong"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-2">
                    <div>
                      <Label>Departure Time</Label>
                      <Input
                        type="datetime-local"
                        name="departureTime"
                        value={leg.departureTime}
                        onChange={(e) => handleLegChange(index, e)}
                      />
                    </div>
                    <div>
                      <Label>Arrival Time</Label>
                      <Input
                        type="datetime-local"
                        name="arrivalTime"
                        value={leg.arrivalTime}
                        onChange={(e) => handleLegChange(index, e)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Transport Type</Label>
                    <Input
                      name="transportType"
                      value={leg.transportType}
                      onChange={(e) => handleLegChange(index, e)}
                      placeholder="Bus / Train / Flight"
                    />
                  </div>

                  <div className="mt-2">
                    <Label>Notes</Label>
                    <Textarea
                      name="notes"
                      value={leg.notes}
                      onChange={(e) => handleLegChange(index, e)}
                      placeholder="Hotel check-in, sightseeing, etc."
                    />
                  </div>

                  <Button
                    type="button"
                    variant="destructive"
                    className="mt-3"
                    onClick={() => removeLeg(index)}
                  >
                    Remove Leg
                  </Button>
                </Card>
              ))}

              <Button type="button" variant="outline" onClick={addLeg}>
                + Add Another Leg
              </Button>
            </div>

            <Button type="submit" className="w-full">
              Save Trip
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default TripForm;
