import React, {useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeDetails } from '../ui/uiSlice'
import { fetchWorkDetails } from '../search/searchSlice'
import { toggleFavorite } from '../favorites/favoritesSlice'

export default function DetailModal() {
  const dispatch = useDispatch();
  const { detailsOpen, activeWorkKey } = useSelector(state => state.ui);
  // ... (other redux state)

  // Local state for animation control
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (detailsOpen && activeWorkKey) {
      dispatch(fetchWorkDetails(activeWorkKey));
      setShow(true); // Trigger fade-in
    } else {
      setShow(false); // Trigger fade-out
    }
  }, [detailsOpen, activeWorkKey, dispatch]);

  if (!detailsOpen) return null;

  const handleClose = () => {
    setShow(false);
    // Wait for animation to finish before clearing state in Redux
    setTimeout(() => {
      dispatch(closeDetails());
    }, 300); // Should match transition duration
  };
  
  // ... (handleBackdropClick)

  return (
    <div 
      className={`fixed inset-0 flex items-center justify-center p-4 z-50 transition-all duration-300 ease-in-out
        ${show ? 'bg-black/60 backdrop-blur-sm' : 'bg-black/0 backdrop-blur-none'}`
      }
      onClick={handleBackdropClick}
    >
      <div 
        className={`bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden transition-all duration-300 ease-in-out
          ${show ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`
        }
      >
        {/* ... The rest of your modal content is great and doesn't need changes ... */}
      </div>
    </div>
  );
}
