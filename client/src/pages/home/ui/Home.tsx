import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/ui/button";
import { createRoom } from "@/shared/api/socket";
import { routerPaths } from "@/shared/config/routerPaths";

export const HomePage = () => {
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = () => {
    setIsCreating(true);
    createRoom(({ roomId }) => navigate(routerPaths.room(roomId)));
  };

  return (
    <div className="mt-24 flex flex-col items-center gap-4">
      <h1 className="text-2xl font-semibold">Парная сессия</h1>
      <Button onClick={handleCreate} disabled={isCreating}>
        Создать комнату
      </Button>
    </div>
  );
};
