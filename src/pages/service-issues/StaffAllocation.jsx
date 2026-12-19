/* eslint-disable no-unused-vars */

import React, { useState } from "react";
import { Box, Chip, Typography } from "@mui/material";
import {
  MoreHorizontal,
  X,
  CheckSquare,
  Clock,
  Calendar,
  Tag,
  List,
  Type,
  Trash
} from "react-feather";
import Header from "../../components/Header";

const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];
  return `${date.getDate()} ${months[date.getMonth()]}`;
};

const calculateTaskProgress = (tasks) => {
  if (!tasks || tasks.length === 0) return 0;
  const completed = tasks.filter((t) => t.completed).length;
  return Math.round((completed / tasks.length) * 100);
};

const StaffAllocation = () => {
  // Sample initial data structure with only 3 fixed boards
  const initialBoards = [
    {
      id: 1,
      title: "To Do",
      cards: [
        {
          id: 1,
          title: "Fix login issue",
          desc: "Customers unable to login with correct credentials",
          labels: [{ text: "Critical", color: "#a8193d" }],
          date: new Date().toISOString().split("T")[0],
          tasks: [
            { id: 1, text: "Reproduce issue", completed: false },
            { id: 2, text: "Debug authentication flow", completed: false }
          ],
          status: "Pending",
          assignedTo: "John Doe"
        },
        getEmptyDropTarget(1) // Add empty drop target
      ]
    },
    {
      id: 2,
      title: "In Progress",
      cards: [getEmptyDropTarget(2)] // Start with just the drop target
    },
    {
      id: 3,
      title: "Completed",
      cards: [getEmptyDropTarget(3)] // Start with just the drop target
    }
  ];
  // Helper function to create empty drop targets
  function getEmptyDropTarget(boardId) {
    return {
      id: `drop-target-${boardId}-${Date.now()}`,
      isDropTarget: true, // Flag to identify drop targets
      title: "",
      desc: "",
      labels: [],
      date: "",
      tasks: [],
      status: "",
      assignedTo: ""
    };
  }

  const [boards, setBoards] = useState(initialBoards);
  const [targetCard, setTargetCard] = useState({ bid: "", cid: "" });
  const [showModal, setShowModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedBoardId, setSelectedBoardId] = useState(null);

  // Modified addCard function to maintain drop target
  const addCard = (boardId, title) => {
    const newCard = {
      id: Date.now() + Math.random(),
      title,
      desc: "",
      labels: [],
      date: new Date().toISOString().split("T")[0],
      tasks: [],
      status: "Pending",
      assignedTo: ""
    };

    setBoards(
      boards.map((board) => {
        if (board.id === boardId) {
          // Filter out any existing drop targets before adding new card
          const cardsWithoutDropTargets = board.cards.filter(
            (card) => !card.isDropTarget
          );
          return {
            ...board,
            cards: [
              ...cardsWithoutDropTargets,
              newCard,
              getEmptyDropTarget(boardId)
            ]
          };
        }
        return board;
      })
    );
  };

  // Modified removeCard function to maintain drop target
  const removeCard = (boardId, cardId) => {
    setBoards(
      boards.map((board) => {
        if (board.id === boardId) {
          // Filter out the card to be removed, but keep drop targets
          const remainingCards = board.cards.filter(
            (card) => card.id !== cardId && !card.isDropTarget
          );

          // If no cards left except drop targets, keep one drop target
          if (remainingCards.length === 0) {
            return { ...board, cards: [getEmptyDropTarget(boardId)] };
          }

          // Otherwise, keep the remaining cards plus one drop target
          return {
            ...board,
            cards: [...remainingCards, getEmptyDropTarget(boardId)]
          };
        }
        return board;
      })
    );
  };

  // Modified dragEnd handler to handle drop targets
  const handleDragEnd = (sourceBoardId, sourceCardId) => {
    if (!targetCard.bid || !targetCard.cid) return;

    const sourceBoardIndex = boards.findIndex((b) => b.id === sourceBoardId);
    const targetBoardIndex = boards.findIndex((b) => b.id === targetCard.bid);

    if (sourceBoardIndex < 0 || targetBoardIndex < 0) return;

    // Find the source card (skip drop targets)
    const sourceCardIndex = boards[sourceBoardIndex].cards.findIndex(
      (c) => c.id === sourceCardId && !c.isDropTarget
    );

    if (sourceCardIndex < 0) return;

    const cardToMove = boards[sourceBoardIndex].cards[sourceCardIndex];

    // Update status based on target board title
    let newStatus = cardToMove.status;
    if (boards[targetBoardIndex].title === "To Do") newStatus = "Pending";
    if (boards[targetBoardIndex].title === "In Progress")
      newStatus = "In Progress";
    if (boards[targetBoardIndex].title === "Completed") newStatus = "Resolved";

    const updatedCard = { ...cardToMove, status: newStatus };

    const newBoards = [...boards];

    // Remove from source board (keeping drop targets)
    newBoards[sourceBoardIndex].cards = [
      ...newBoards[sourceBoardIndex].cards.filter(
        (card) => card.id !== sourceCardId
      ),
      getEmptyDropTarget(sourceBoardId)
    ];

    // Add to target board (replacing drop target)
    newBoards[targetBoardIndex].cards = [
      ...newBoards[targetBoardIndex].cards.filter((card) => !card.isDropTarget),
      updatedCard,
      getEmptyDropTarget(targetCard.bid)
    ];

    setBoards(newBoards);
    setTargetCard({ bid: "", cid: "" });
  };

  const handleDragEnter = (boardId, cardId) => {
    if (targetCard.cid === cardId) return;
    setTargetCard({ bid: boardId, cid: cardId });
  };

  // Update card details
  const updateCard = (boardId, cardId, updatedCard) => {
    setBoards(
      boards.map((board) => {
        if (board.id === boardId) {
          return {
            ...board,
            cards: board.cards.map((card) =>
              card.id === cardId ? updatedCard : card
            )
          };
        }
        return board;
      })
    );
  };

  // Open card details modal
  const openCardModal = (boardId, card) => {
    setSelectedCard(card);
    setSelectedBoardId(boardId);
    setShowModal(true);
  };

  return (
    <Box m="20px">
      <Header
        title="Task Assignment Board"
        subtitle="Drag and drop tasks to update their status"
      />

      <Box
        sx={{
          display: "flex",
          gap: "20px",
          overflowX: "auto",
          padding: "20px 0",
          minHeight: "70vh"
        }}
      >
        {boards.map((board) => (
          <BoardColumn
            key={board.id}
            board={board}
            onAddCard={addCard}
            onRemoveCard={removeCard}
            onDragEnd={handleDragEnd}
            onDragEnter={handleDragEnter}
            onCardClick={openCardModal}
          />
        ))}
      </Box>

      {showModal && selectedCard && (
        <CardModal
          card={selectedCard}
          boardId={selectedBoardId}
          onClose={() => setShowModal(false)}
          onUpdate={updateCard}
        />
      )}
    </Box>
  );
};

// Board Column Component
// Updated BoardColumn component to hide drop targets visually
const BoardColumn = ({
  board,
  onAddCard,
  onRemoveCard,
  onDragEnd,
  onDragEnter, // This is the prop we need to use
  onCardClick
}) => {
  return (
    <Box
      sx={{
        minWidth: "300px",
        backgroundColor: "#f5f5f5",
        borderRadius: "8px",
        padding: "15px",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        height: "fit-content"
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
        {board.title} ({board.cards.filter((card) => !card.isDropTarget).length}
        )
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          flexGrow: 1,
          overflowY: "auto",
          maxHeight: "70vh"
        }}
      >
        {board.cards
          .filter((card) => !card.isDropTarget) // Don't show drop targets
          .map((card) => (
            <TaskCard
              key={card.id}
              card={card}
              boardId={board.id}
              onRemove={() => onRemoveCard(board.id, card.id)}
              onDragEnd={() => onDragEnd(board.id, card.id)}
              onDragEnter={() => onDragEnter(board.id, card.id)}
              onClick={() => onCardClick(board.id, card)}
            />
          ))}

        {/* Show the drop target at the bottom if board is empty */}
        {board.cards.filter((card) => !card.isDropTarget).length === 0 && (
          <Box
            sx={{
              height: "60px",
              border: "2px dashed #ccc",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#666"
            }}
            onDragEnter={() => {
              const dropTarget = board.cards.find((card) => card.isDropTarget);
              if (dropTarget) {
                onDragEnter(board.id, dropTarget.id); // Changed from handleDragEnter to onDragEnter
              }
            }}
          >
            Drop here
          </Box>
        )}

        <AddCardInput onAddCard={(title) => onAddCard(board.id, title)} />
      </Box>
    </Box>
  );
};

// Task Card Component
const TaskCard = ({
  card,
  boardId,
  onRemove,
  onDragEnd,
  onDragEnter,
  onClick
}) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <Box
      sx={{
        backgroundColor: "white",
        borderRadius: "8px",
        padding: "15px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        cursor: "pointer",
        "&:hover": { boxShadow: "0 2px 5px rgba(0,0,0,0.2)" },
        position: "relative"
      }}
      draggable
      onDragEnd={onDragEnd}
      onDragEnter={onDragEnter}
      onClick={onClick}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "10px"
        }}
      >
        <Box sx={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
          {card.labels.map((label, index) => (
            <Chip
              key={index}
              label={label.text}
              size="small"
              sx={{
                backgroundColor: label.color,
                color: "white",
                fontSize: "0.7rem",
                height: "20px"
              }}
            />
          ))}
        </Box>

        <MoreHorizontal
          style={{ cursor: "pointer" }}
          onClick={(e) => {
            e.stopPropagation();
            setShowDropdown(!showDropdown);
          }}
        />

        {showDropdown && (
          <Box
            sx={{
              position: "absolute",
              right: "10px",
              top: "30px",
              backgroundColor: "white",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              borderRadius: "4px",
              padding: "8px",
              zIndex: 10
            }}
          >
            <Typography
              sx={{
                padding: "5px 10px",
                cursor: "pointer",
                "&:hover": { backgroundColor: "#f0f0f0" }
              }}
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
                setShowDropdown(false);
              }}
            >
              Delete Card
            </Typography>
          </Box>
        )}
      </Box>

      <Typography
        variant="subtitle1"
        sx={{ fontWeight: "bold", marginBottom: "5px" }}
      >
        {card.title}
      </Typography>

      {card.assignedTo && (
        <Typography
          variant="body2"
          sx={{ color: "#666", marginBottom: "10px" }}
        >
          Assigned to: {card.assignedTo}
        </Typography>
      )}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "10px"
        }}
      >
        {card.date && (
          <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <Clock size={14} />
            <Typography variant="caption">{formatDate(card.date)}</Typography>
          </Box>
        )}

        {card.tasks && card.tasks.length > 0 && (
          <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <CheckSquare size={14} />
            <Typography variant="caption">
              {card.tasks.filter((t) => t.completed).length}/{card.tasks.length}
            </Typography>
          </Box>
        )}
      </Box>

      <Box
        sx={{
          width: "100%",
          height: "4px",
          backgroundColor: "#e0e0e0",
          borderRadius: "2px",
          marginTop: "10px"
        }}
      >
        <Box
          sx={{
            width: `${calculateTaskProgress(card.tasks)}%`,
            height: "100%",
            backgroundColor:
              calculateTaskProgress(card.tasks) === 100 ? "#4caf50" : "#2196f3",
            borderRadius: "2px"
          }}
        />
      </Box>

      <Box sx={{ marginTop: "5px" }}>
        <Chip
          label={card.status}
          size="small"
          color={
            card.status === "Resolved"
              ? "success"
              : card.status === "In Progress"
              ? "warning"
              : "error"
          }
          sx={{ fontWeight: "bold" }}
        />
      </Box>
    </Box>
  );
};

// Add Card Input Component
const AddCardInput = ({ onAddCard }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddCard(inputValue);
      setInputValue("");
    }
    setIsEditing(false);
  };

  return (
    <Box sx={{ marginTop: "auto" }}>
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter card title"
            autoFocus
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ddd",
              outline: "none"
            }}
          />
          <Box sx={{ display: "flex", gap: "5px", marginTop: "5px" }}>
            <button
              type="submit"
              style={{
                padding: "5px 10px",
                backgroundColor: "#1976d2",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Add Card
            </button>
            <X
              style={{ cursor: "pointer" }}
              onClick={() => setIsEditing(false)}
            />
          </Box>
        </form>
      ) : (
        <Typography
          sx={{
            padding: "8px",
            color: "#666",
            "&:hover": { backgroundColor: "#e0e0e0", borderRadius: "4px" },
            cursor: "pointer"
          }}
          onClick={() => setIsEditing(true)}
        >
          + Add Card
        </Typography>
      )}
    </Box>
  );
};

// Card Modal Component
const CardModal = ({ card, boardId, onClose, onUpdate }) => {
  // Sample data for dropdowns
  const connectionIds = ["CON001", "CON002", "CON003", "CON004", "CON005"];
  const staffMembers = [
    "John Doe",
    "Jane Smith",
    "Mike Johnson",
    "Sarah Williams",
    "David Brown"
  ];

  const [cardData, setCardData] = useState(card);

  const handleTitleChange = (value) => {
    setCardData({ ...cardData, title: value });
  };

  const handleDescChange = (value) => {
    setCardData({ ...cardData, desc: value });
  };

  const handleDateChange = (e) => {
    setCardData({ ...cardData, date: e.target.value });
  };

  const handleConnectionIdChange = (e) => {
    setCardData({ ...cardData, connectionId: e.target.value });
  };

  const handleAssigneeChange = (e) => {
    setCardData({ ...cardData, assignedTo: e.target.value });
  };

  const addTask = (text) => {
    setCardData({
      ...cardData,
      tasks: [
        ...cardData.tasks,
        {
          id: Date.now() + Math.random(),
          text,
          completed: false
        }
      ]
    });
  };

  const removeTask = (id) => {
    setCardData({
      ...cardData,
      tasks: cardData.tasks.filter((t) => t.id !== id)
    });
  };

  const toggleTask = (id, completed) => {
    setCardData({
      ...cardData,
      tasks: cardData.tasks.map((t) => (t.id === id ? { ...t, completed } : t))
    });
  };

  const handleSave = () => {
    onUpdate(boardId, card.id, cardData);
    onClose();
  };

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000
      }}
      onClick={onClose}
    >
      <Box
        sx={{
          backgroundColor: "white",
          borderRadius: "8px",
          padding: "20px",
          width: "600px",
          maxHeight: "80vh",
          overflowY: "auto"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px"
          }}
        >
          <Typography variant="h6">Task Details</Typography>
          <X style={{ cursor: "pointer" }} onClick={onClose} />
        </Box>

        <Box sx={{ marginBottom: "20px" }}>
          <Typography variant="subtitle2" sx={{ marginBottom: "5px" }}>
            Title
          </Typography>
          <input
            type="text"
            value={cardData.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ddd"
            }}
          />
        </Box>

        <Box sx={{ marginBottom: "20px" }}>
          <Typography variant="subtitle2" sx={{ marginBottom: "5px" }}>
            Description
          </Typography>
          <textarea
            value={cardData.desc}
            onChange={(e) => handleDescChange(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ddd",
              minHeight: "80px"
            }}
          />
        </Box>

        <Box sx={{ marginBottom: "20px" }}>
          <Typography variant="subtitle2" sx={{ marginBottom: "5px" }}>
            Connection ID
          </Typography>
          <select
            value={cardData.connectionId || ""}
            onChange={handleConnectionIdChange}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ddd"
            }}
          >
            <option value="">Select Connection ID</option>
            {connectionIds.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </Box>

        <Box sx={{ marginBottom: "20px" }}>
          <Typography variant="subtitle2" sx={{ marginBottom: "5px" }}>
            Assigned To
          </Typography>
          <select
            value={cardData.assignedTo || ""}
            onChange={handleAssigneeChange}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ddd"
            }}
          >
            <option value="">Select Staff Member</option>
            {staffMembers.map((staff) => (
              <option key={staff} value={staff}>
                {staff}
              </option>
            ))}
          </select>
        </Box>

        <Box sx={{ marginBottom: "20px" }}>
          <Typography variant="subtitle2" sx={{ marginBottom: "5px" }}>
            Due Date
          </Typography>
          <input
            type="date"
            value={cardData.date}
            onChange={handleDateChange}
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ddd"
            }}
          />
        </Box>

        <Box sx={{ marginBottom: "20px" }}>
          <Typography variant="subtitle2" sx={{ marginBottom: "5px" }}>
            Tasks
          </Typography>
          <Box sx={{ marginBottom: "10px" }}>
            {cardData.tasks.map((task) => (
              <Box
                key={task.id}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "5px"
                }}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={(e) => toggleTask(task.id, e.target.checked)}
                />
                <Typography
                  sx={{
                    flexGrow: 1,
                    textDecoration: task.completed ? "line-through" : "none",
                    color: task.completed ? "#888" : "inherit"
                  }}
                >
                  {task.text}
                </Typography>
                <Trash
                  size={16}
                  style={{ cursor: "pointer", color: "#888" }}
                  onClick={() => removeTask(task.id)}
                />
              </Box>
            ))}
          </Box>
          <input
            type="text"
            placeholder="Add task"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.target.value.trim()) {
                addTask(e.target.value.trim());
                e.target.value = "";
              }
            }}
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ddd",
              width: "100%"
            }}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px"
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "8px 16px",
              backgroundColor: "#f5f5f5",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              padding: "8px 16px",
              backgroundColor: "#1976d2",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Save
          </button>
        </Box>
      </Box>
    </Box>
  );
};

export default StaffAllocation;
