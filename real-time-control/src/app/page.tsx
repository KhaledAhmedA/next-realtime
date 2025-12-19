'use client';
import Link from "next/link";
import { useState } from "react";

export default function Home() {

  const [boradTitle, setBoardTitle] = useState("");
  const [editingTitle, setEdititngTitle] = useState("");
  const [isEditingBoard, setIsEditingBoard] = useState(false);
  const [isEditingId, setIsEditingId] = useState(0);



  const handleCreateBoard = () => {
    // Logic to create a new board
  }

  const handleDeleteBoard = () => {
    // Logic to delete a board
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Board (Real Time)
      </h1>

      <div className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="Enter board title"
          value={boradTitle}
          onChange={(e) => setBoardTitle(e.target.value)}
          className="flex-1 border p-2 rounded shadow-sm"
        />
        <button
          onClick={handleCreateBoard}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Create
        </button>
      </div>

      {/*  */}
      <div className="grid grid-cols-1 md:grid-cols-3 sm-grid-col-2 gap-4">

        <div className="border rounded-lg bg-white p-4 shadow hover:shadow-md transition relative group">
          {isEditingBoard ? (<>

            <div className="space-y-2">
              <input
                type="text"
                className="w-full p-2 border rounded"
                onChange={(e) => setEdititngTitle(e.target.value)}
                autoFocus
              />
            </div>

            <div className="flex gap-2 mt-2">
              <button className="bg-green-400 text-white px-3 py-1 rounded text-sm">Save</button>
              <button className="bg-gray-300 text-white px-3 py-1 rounded text-sm">Cancel</button>

            </div>

          </>) : (<>

            <Link href={'/boards'}
              className="font-medium block mb-2"
            >
              Board Title
            </Link>

            <div className="flex justify-between mt-2">
              <button
                className="text-sm cursor-pointer text-blue-500 hover:text-gray-700 hover:underline"
                onClick={() => {
                  setIsEditingId(1);
                  setEdititngTitle("Board Title");
                }}
              >
                Edit
              </button>
              <button
                className="text-sm cursor-pointer text-red-500 hover:text-gray-700 hover:underline"
                onClick={handleDeleteBoard}
              >
                Delete
              </button>
            </div>

          </>)}

        </div>

      </div>


    </div>
  );
}
