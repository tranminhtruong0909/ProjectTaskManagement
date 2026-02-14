// src/components/Workspace/WorkSpaceForm.jsx
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LoadingOutlined, PlusOutlined } from "@ant-design/icons";
import { Modal, Input, Form, message, Upload } from "antd";
import TextType from "@/components/common/ui/TextType";
import SplitText from "@/components/common/ui/SplitText";
import {
  fetchBoardsByUser,
  createNewBoard,
  updateExistingBoard,
  deleteExistingBoard,
  setCurrentBoardId,
} from "../../store/slices/boardSlice";
import {
  fetchCurrentWorkspace,
  updateWorkspaceThunk,
} from "../../store/slices/workspaceSlice";
import PenIcon from "@/components/common/icon/PenIcon";
import TrashIcon from "@/components/common/icon/TrashIcon";

const { TextArea } = Input;

const WorkSpaceForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [boardForm] = Form.useForm();
  const [workspaceForm] = Form.useForm();

  const { currentWorkspace, loadingDetail: workspaceLoading } = useSelector(
    (state) => state.workspace
  );
  const { boards, loading: loadingBoards } = useSelector((state) => state.board);

  const [isBoardModalOpen, setIsBoardModalOpen] = useState(false);
  const [editingBoard, setEditingBoard] = useState(null);
  const [isWorkspaceModalOpen, setIsWorkspaceModalOpen] = useState(false);

  // State cho preview và file background
  const [backgroundPreview, setBackgroundPreview] = useState(null);
  const [backgroundFile, setBackgroundFile] = useState(null); // base64 sạch để gửi

  const currentUserId = JSON.parse(localStorage.getItem("user"))?.id;

  // Fetch workspace hiện tại của user
  useEffect(() => {
    if (currentUserId && !currentWorkspace) {
      dispatch(fetchCurrentWorkspace());
    }
  }, [dispatch, currentUserId, currentWorkspace]);

  // Fetch boards theo userId
  useEffect(() => {
    if (currentUserId) {
      dispatch(fetchBoardsByUser());
    }
  }, [dispatch, currentUserId]);

  const handleOpenWorkspaceModal = () => {
    if (!currentWorkspace) return;
    workspaceForm.setFieldsValue({
      name: currentWorkspace.name,
      description: currentWorkspace.description || "",
    });
    setIsWorkspaceModalOpen(true);
  };

  const handleUpdateWorkspace = async () => {
    try {
      const values = await workspaceForm.validateFields();

      if (!currentUserId) {
        message.error("Không tìm thấy thông tin user. Vui lòng đăng nhập lại.");
        return;
      }

      const payload = {
        id: currentWorkspace.id,
        name: values.name.trim(),
        description: values.description?.trim() || null,
        ownerId: currentUserId,
        backgroundAnimation: null,
        isDeleted: false,
      };

      await dispatch(
        updateWorkspaceThunk({ id: currentWorkspace.id, data: payload })
      ).unwrap();

      message.success("Cập nhật workspace thành công!");
      setIsWorkspaceModalOpen(false);
      workspaceForm.resetFields();

      dispatch(fetchCurrentWorkspace());
    } catch (err) {
      console.error("Lỗi cập nhật workspace:", err);
      message.error("Cập nhật thất bại!");
    }
  };

  const handleOpenBoardModal = (board = null) => {
    setEditingBoard(board);
    setBackgroundPreview(null);
    setBackgroundFile(null);

    if (board) {
      boardForm.setFieldsValue({
        name: board.name,
        description: board.description || "",
        visibility: board.visibility || "Private",
      });
      // Nếu board có backgroundImage (base64 từ backend)
      if (board.backgroundImage) {
        setBackgroundPreview(`data:image/jpeg;base64,${board.backgroundImage}`);
      }
    } else {
      boardForm.resetFields();
    }
    setIsBoardModalOpen(true);
  };

  // Xử lý upload và kiểm tra kích thước < 50MB
  const handleBackgroundUpload = ({ file }) => {
    const isLt50M = file.size / 1024 / 1024 < 50;
    if (!isLt50M) {
      message.error("Ảnh tối đa 50MB!");
      return false; // Không cho upload
    }

    const reader = new FileReader();
    reader.onload = () => {
      setBackgroundPreview(reader.result);
      // Tách base64 sạch (bỏ prefix data:image/...)
      const base64 = reader.result.split(",")[1];
      setBackgroundFile(base64);
    };
    reader.readAsDataURL(file);
    return false; // Ngăn Antd upload tự động
  };

  const handleSubmitBoard = async () => {
    try {
      const values = await boardForm.validateFields();

      if (!currentUserId) {
        message.error("Không tìm thấy userId");
        return;
      }

      const payload = {
        name: values.name.trim(),
        description: values.description?.trim() || null,
        workspaceId: currentWorkspace?.id || null,
        backgroundImage: backgroundFile || null, // base64 sạch
        backgroundAnimation: null,
        visibility: values.visibility || "Private",
        isClosed: false,
        currentUserId: currentUserId,
      };

      if (editingBoard) {
        payload.id = editingBoard.id;
        await dispatch(
          updateExistingBoard({ id: editingBoard.id, data: payload })
        ).unwrap();
        message.success("Cập nhật board thành công!");
      } else {
        await dispatch(createNewBoard(payload)).unwrap();
        message.success("Tạo board mới thành công!");
      }

      dispatch(fetchBoardsByUser());
      setIsBoardModalOpen(false);
      boardForm.resetFields();
      setEditingBoard(null);
      setBackgroundPreview(null);
      setBackgroundFile(null);
    } catch (err) {
      console.error("Lỗi:", err);
      message.error("Thao tác thất bại!");
    }
  };

  const handleDeleteBoard = async (id) => {
    try {
      await dispatch(deleteExistingBoard(id)).unwrap();
      message.success("Xóa board thành công!");
      dispatch(fetchBoardsByUser());
    } catch (err) {
      message.error("Xóa thất bại!");
    }
  };

  const handleBoardClick = (boardId) => {
    dispatch(setCurrentBoardId(boardId)); // giữ nguyên nếu bạn còn dùng

    navigate(`/board/${boardId}`, {
      state: {
        workspaceId: currentWorkspace?.id,   // truyền workspaceId từ trang workspace
      },
    });
  };

  if (workspaceLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <LoadingOutlined style={{ fontSize: 48 }} spin />
      </div>
    );
  }

  if (!currentWorkspace) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-lg">Không tìm thấy workspace</p>
      </div>
    );
  }

  const workspaceBoards = boards.filter((board) => !board.isDeleted);

  return (
    <div className="">
      <div className="mx-auto">
        {/* HEADER WORKSPACE */}
        <div className="mb-12 bg-white rounded-2xl shadow-md border border-gray-300 p-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              <h1 className="text-4xl font-bold text-gray-900 text-left flex items-center gap-3">
                <TextType
                  texts={[currentWorkspace.name]}
                  typingSpeed={60}
                  pauseDuration={2000}
                  showCursor={false}
                />
                <button
                  onClick={handleOpenWorkspaceModal}
                  className="cursor-pointer transition-all hover:scale-110 focus:outline-none"
                  title="Chỉnh sửa workspace"
                >
                  <PenIcon
                    size={28}
                    className="text-gray-600 hover:text-indigo-500 transition-colors"
                  />
                </button>
              </h1>
            </div>
          </div>

          <p className="text-gray-600 text-lg leading-relaxed text-left max-w-4xl mt-4">
            <SplitText
              text={currentWorkspace.description || "Chưa có mô tả"}
              delay={30}
              duration={0.8}
              splitType="chars"
              from={{ opacity: 0, y: 20 }}
              to={{ opacity: 1, y: 0 }}
            />
          </p>
        </div>

        {/* DANH SÁCH BOARD */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loadingBoards ? (
            <div className="col-span-full flex justify-center py-20">
              <LoadingOutlined style={{ fontSize: 48 }} spin />
            </div>
          ) : (
            <>
              {workspaceBoards.map((board) => (
                <div
                  key={board.id}
                  className="relative rounded-xl overflow-hidden cursor-pointer transition-all hover:shadow-2xl group  shadow-sm hover: aspect-[4/3]"
                  onClick={() => handleBoardClick(board.id)}
                >
                  <div
                    className="absolute inset-0 top-0 bottom-1/4"
                    style={{
                      backgroundImage: board.backgroundImage
                        ? `url(data:image/jpeg;base64,${board.backgroundImage})`
                        : "none",
                      backgroundColor: "#0079bf", // fallback nếu không có ảnh
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-white p-5 border-t border-gray-200 shadow-md">
                    <h3 className="text-gray-900 text-xl text-left line-clamp-2">
                      {board.name}
                    </h3>
                  </div>

                  <div className="absolute top-0 right-0 w-full opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <div className="flex justify-end gap-2 bg-white/80 backdrop-blur px-3 py-2 shadow-md">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenBoardModal(board);
                        }}
                        className="p-1.5 hover:bg-blue-100 rounded-md transition"
                      >
                        <PenIcon
                          size={18}
                          className="text-gray-700 hover:text-blue-900 transition-colors"
                        />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteBoard(board.id);
                        }}
                        className="p-1.5 hover:bg-red-50 rounded-md transition"
                      >
                        <TrashIcon size={18} className="text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div
                onClick={() => handleOpenBoardModal()}
                className="border-2 border-dashed border-gray-400 rounded-xl aspect-[4/3] flex flex-col items-center justify-center cursor-pointer hover:border-gray-600 hover:bg-gray-100 transition bg-white"
              >
                <PlusOutlined style={{ fontSize: 36, color: "#666" }} />
                <p className="mt-4 text-gray-700 font-medium text-lg">
                  Tạo board mới
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modal tạo/sửa board */}
      <Modal
        title={editingBoard ? "Sửa Board" : "Tạo Board Mới"}
        open={isBoardModalOpen}
        onCancel={() => {
          setIsBoardModalOpen(false);
          boardForm.resetFields();
          setEditingBoard(null);
          setBackgroundPreview(null);
          setBackgroundFile(null);
        }}
        onOk={handleSubmitBoard}
        okText={editingBoard ? "Cập nhật" : "Tạo"}
        cancelText="Hủy"
      >
        <Form form={boardForm} layout="vertical">
          <Form.Item
            name="name"
            label="Tên board"
            rules={[{ required: true, message: "Vui lòng nhập tên board!" }]}
          >
            <Input placeholder="Ví dụ: Sprint Planning" />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <TextArea rows={3} placeholder="Mô tả ngắn về board..." />
          </Form.Item>

          {/* Upload ảnh nền - giới hạn 50MB */}
          <Form.Item label="Ảnh nền (backgroundImage)">
            <Upload
              listType="picture-card"
              className="avatar-uploader"
              showUploadList={false}
              accept="image/*"
              customRequest={({ file, onSuccess }) => {
                // Không gửi request thật, chỉ đọc file local
                const reader = new FileReader();
                reader.onload = () => {
                  setBackgroundPreview(reader.result);
                  const base64 = reader.result.split(",")[1];
                  setBackgroundFile(base64);
                  onSuccess("ok"); // Giả lập thành công để Antd không báo lỗi
                };
                reader.readAsDataURL(file);
              }}
              beforeUpload={(file) => {
                const isLt50M = file.size / 1024 / 1024 < 50;
                if (!isLt50M) {
                  message.error("Ảnh tối đa 50MB!");
                  return Upload.LIST_IGNORE;
                }
                return true;
              }}
            >
              {backgroundPreview ? (
                <img
                  src={backgroundPreview}
                  alt="background preview"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <div>
                  <PlusOutlined />
                  <div style={{ marginTop: 8 }}>Upload ảnh (tối đa 50MB)</div>
                </div>
              )}
            </Upload>
            <p className="text-xs text-gray-500 mt-1">
              Định dạng jpg/png, kích thước tối đa 50MB
            </p>
          </Form.Item>

          <Form.Item name="visibility" label="Quyền xem" initialValue="Private">
            <select className="w-full p-3 border border-gray-300 rounded-md">
              <option value="Private">Riêng tư</option>
              <option value="Public">Công khai</option>
            </select>
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal chỉnh sửa Workspace */}
      <Modal
        title="Chỉnh sửa Workspace"
        open={isWorkspaceModalOpen}
        onCancel={() => {
          setIsWorkspaceModalOpen(false);
          workspaceForm.resetFields();
        }}
        onOk={handleUpdateWorkspace}
        okText="Cập nhật"
        cancelText="Hủy"
      >
        <Form form={workspaceForm} layout="vertical">
          <Form.Item
            name="name"
            label="Tên Workspace"
            rules={[{ required: true, message: "Vui lòng nhập tên workspace!" }]}
          >
            <Input placeholder="Ví dụ: Dự án Cá nhân" />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <TextArea rows={4} placeholder="Mô tả về workspace này..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default WorkSpaceForm;