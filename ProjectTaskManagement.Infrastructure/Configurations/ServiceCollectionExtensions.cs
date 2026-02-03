using Microsoft.Extensions.DependencyInjection;
using ProjectTaskManagement.Domain.Entities;
using ProjectTaskManagement.Infrastructure.Base.Repositories;
using ProjectTaskManagement.Infrastructure.Interfaces;
using ProjectTaskManagement.Infrastructure.Repositories.Attachments;
using ProjectTaskManagement.Infrastructure.Repositories.Authen;
using ProjectTaskManagement.Infrastructure.Repositories.BoardMembers;
using ProjectTaskManagement.Infrastructure.Repositories.Boards;
using ProjectTaskManagement.Infrastructure.Repositories.Chatbot;
using ProjectTaskManagement.Infrastructure.Repositories.ChecklistItems;
using ProjectTaskManagement.Infrastructure.Repositories.Checklists;
using ProjectTaskManagement.Infrastructure.Repositories.ConversationParticipants;
using ProjectTaskManagement.Infrastructure.Repositories.Conversations;
using ProjectTaskManagement.Infrastructure.Repositories.TaskAssignees;
using ProjectTaskManagement.Infrastructure.Repositories.TaskComments;
using ProjectTaskManagement.Infrastructure.Repositories.TaskItems;
using ProjectTaskManagement.Infrastructure.Repositories.TaskLists;
using ProjectTaskManagement.Infrastructure.Repositories.Token;
using ProjectTaskManagement.Infrastructure.Repositories.Users;
using ProjectTaskManagement.Infrastructure.Repositories.Workspaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;


namespace ProjectTaskManagement.Infrastructure.Configurations
{
    public static class ServiceCollectionExtensions
    {
        public static IServiceCollection AddInfrastructureServices(this IServiceCollection services)
        {
            services.AddScoped<IUserRepository, UserRepository>();
            services.AddScoped<ITokenRepository, TokenRepository>();
            services.AddScoped<IAuthenRepository, AuthenRepository>();
            services.AddScoped<IWorkspaceRepository, WorkspacesRepository>();
            services.AddScoped<IBoardRepository, BoardRepository>();
            services.AddScoped<IBoardMemberRepository, BoardMemberRepository>();
            services.AddScoped<ITaskListRepository, TaskListRepository>();
            services.AddScoped<ITaskItemRepository, TaskItemRepository>();
            services.AddScoped<ITaskCommentRepository, TaskCommentRepository>();
            services.AddScoped<ITaskAssigneeRepository, TaskAssigneeRepository>();
            services.AddScoped<ICheckListRepository, CheckListRepository>();
            services.AddScoped<IChecklistItemRepository, ChecklistItemRepository>();
            services.AddScoped<IConversationRepository, ConversationRepository>();
            services.AddScoped<IConversationParticipantRepository, ConversationParticipantRepository>();
            services.AddScoped<IAttachmentRepository, AttachmentRepository>();
            services.AddScoped<IChatbotRepository, ChatbotRepository>();

            return services;
        }
    }
}
